<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class AdminInfrastructureController extends Controller
{
    private function backupDir(): string
    {
        $dir = storage_path('app/backups');
        if (! File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }
        return $dir;
    }

    private function listBackups(): array
    {
        $dir = $this->backupDir();
        $files = File::files($dir);
        $list = [];
        foreach ($files as $f) {
            if ($f->getExtension() !== 'sql') {
                continue;
            }
            $list[] = [
                'name' => $f->getFilename(),
                'size_bytes' => $f->getSize(),
                'size_kb' => round($f->getSize() / 1024, 1),
                'created_at' => date('c', $f->getMTime()),
            ];
        }
        usort($list, fn ($a, $b) => strcmp($b['created_at'], $a['created_at']));
        return $list;
    }

    public function status(): JsonResponse
    {
        $dbOk = false;
        $dbVersion = '';
        $dbName = (string) config('database.connections.mysql.database');
        $tablesCount = 0;
        $dbSizeMb = 0;

        try {
            $pdo = DB::connection()->getPdo();
            $dbOk = true;
            $dbVersion = (string) $pdo->getAttribute(\PDO::ATTR_SERVER_VERSION);
            $tables = DB::select('SHOW TABLES');
            $tablesCount = count($tables);
            $sizeRow = DB::selectOne(
                'SELECT ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS size_mb FROM information_schema.tables WHERE table_schema = ?',
                [$dbName]
            );
            $dbSizeMb = (float) ($sizeRow->size_mb ?? 0);
        } catch (\Throwable) {
            $dbOk = false;
        }

        $diskTotal = @disk_total_space(base_path()) ?: 0;
        $diskFree = @disk_free_space(base_path()) ?: 0;

        $mailHost = (string) config('mail.mailers.smtp.host', '');
        $mailPort = (string) config('mail.mailers.smtp.port', '');
        $mailUser = (string) config('mail.mailers.smtp.username', '');
        $mailMailer = (string) config('mail.default', 'log');
        $smtpConfigured = $mailMailer === 'smtp' && $mailHost !== '' && $mailUser !== '';

        return response()->json([
            'database' => [
                'ok' => $dbOk,
                'driver' => config('database.default'),
                'name' => $dbName,
                'version' => $dbVersion,
                'tables' => $tablesCount,
                'size_mb' => $dbSizeMb,
            ],
            'runtime' => [
                'php' => PHP_VERSION,
                'laravel' => app()->version(),
                'env' => app()->environment(),
                'debug' => (bool) config('app.debug'),
                'app_url' => config('app.url'),
                'cache_driver' => config('cache.default'),
                'queue_driver' => config('queue.default'),
                'disk_free_gb' => round($diskFree / 1024 / 1024 / 1024, 2),
                'disk_total_gb' => round($diskTotal / 1024 / 1024 / 1024, 2),
            ],
            'mail' => [
                'mailer' => $mailMailer,
                'configured' => $smtpConfigured,
                'host' => $mailHost,
                'port' => $mailPort,
                'scheme' => (string) config('mail.mailers.smtp.scheme', ''),
                'from_address' => (string) config('mail.from.address', ''),
                'from_name' => (string) config('mail.from.name', ''),
            ],
            'backups' => $this->listBackups(),
        ]);
    }

    public function createBackup(Request $request): JsonResponse
    {
        try {
            $pdo = DB::connection()->getPdo();
            $dbName = (string) DB::connection()->getDatabaseName();
            $tables = $pdo->query('SHOW TABLES')->fetchAll(\PDO::FETCH_COLUMN);

            $sql = "-- UTEH Portal Database Backup\n";
            $sql .= "-- Database: `{$dbName}`\n";
            $sql .= '-- Generated at: ' . now()->toDateTimeString() . "\n\n";
            $sql .= "SET FOREIGN_KEY_CHECKS=0;\n\n";

            foreach ($tables as $table) {
                $safeTable = str_replace('`', '``', $table);
                $createRow = $pdo->query("SHOW CREATE TABLE `{$safeTable}`")->fetch(\PDO::FETCH_NUM);
                if (! $createRow) {
                    continue;
                }
                $sql .= "DROP TABLE IF EXISTS `{$safeTable}`;\n";
                $sql .= $createRow[1] . ";\n\n";

                $stmt = $pdo->query("SELECT * FROM `{$safeTable}`");
                $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
                if (! empty($rows)) {
                    $cols = array_map(fn ($c) => '`' . str_replace('`', '``', $c) . '`', array_keys($rows[0]));
                    $colList = implode(', ', $cols);
                    foreach (array_chunk($rows, 100) as $chunk) {
                        $values = [];
                        foreach ($chunk as $row) {
                            $escaped = array_map(function ($val) use ($pdo) {
                                if ($val === null) return 'NULL';
                                return $pdo->quote((string) $val);
                            }, array_values($row));
                            $values[] = '(' . implode(', ', $escaped) . ')';
                        }
                        $sql .= "INSERT INTO `{$safeTable}` ({$colList}) VALUES\n" . implode(",\n", $values) . ";\n";
                    }
                    $sql .= "\n";
                }
            }

            $sql .= "SET FOREIGN_KEY_CHECKS=1;\n";

            $fileName = 'uteh_portal_' . now()->format('Ymd_His') . '.sql';
            $fullPath = $this->backupDir() . DIRECTORY_SEPARATOR . $fileName;
            File::put($fullPath, $sql);

            ActivityLogger::log(
                $request,
                'backup.created',
                "Tạo bản sao lưu cơ sở dữ liệu: {$fileName}",
                'backup',
                $fileName
            );

            return response()->json([
                'message' => "Đã tạo bản sao lưu {$fileName} thành công.",
                'file' => [
                    'name' => $fileName,
                    'size_kb' => round(strlen($sql) / 1024, 1),
                    'created_at' => now()->toISOString(),
                ],
                'backups' => $this->listBackups(),
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Không thể tạo bản sao lưu: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function downloadBackup(string $file): BinaryFileResponse|JsonResponse
    {
        if (! preg_match('/^[a-zA-Z0-9._-]+\.sql$/', $file)) {
            return response()->json(['message' => 'Tên tệp không hợp lệ.'], 400);
        }
        $fullPath = $this->backupDir() . DIRECTORY_SEPARATOR . basename($file);
        if (! File::exists($fullPath)) {
            return response()->json(['message' => 'Không tìm thấy bản sao lưu.'], 404);
        }

        return response()->download($fullPath, basename($file), [
            'Content-Type' => 'application/sql',
        ]);
    }

    public function clearCache(Request $request): JsonResponse
    {
        Artisan::call('cache:clear');
        Artisan::call('view:clear');

        ActivityLogger::log(
            $request,
            'system.cache_cleared',
            'Xóa bộ nhớ đệm ứng dụng (cache & view).',
            'system'
        );

        return response()->json([
            'message' => 'Đã xóa bộ nhớ đệm hệ thống thành công.',
        ]);
    }
}
