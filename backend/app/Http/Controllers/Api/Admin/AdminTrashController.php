<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\Testimonial;
use App\Models\UseCase;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminTrashController extends Controller
{
    private function modelMap(): array
    {
        return [
            'resource' => ['class' => ResourceItem::class, 'label' => 'Tài nguyên & Tin tức', 'title' => 'title_vi'],
            'use_case' => ['class' => UseCase::class, 'label' => 'Ca ứng dụng thực tế', 'title' => 'title_vi'],
            'poc_request' => ['class' => PocRequest::class, 'label' => 'Đơn tư vấn PoC', 'title' => 'full_name'],
            'contact_message' => ['class' => ContactMessage::class, 'label' => 'Tin nhắn liên hệ', 'title' => 'full_name'],
            'partner' => ['class' => Partner::class, 'label' => 'Khách hàng & Đối tác', 'title' => 'name'],
            'testimonial' => ['class' => Testimonial::class, 'label' => 'Phản hồi khách hàng', 'title' => 'author_name'],
            'faq' => ['class' => Faq::class, 'label' => 'Câu hỏi thường gặp', 'title' => 'question_vi'],
        ];
    }

    public function index(Request $request): JsonResponse
    {
        $filterType = $request->query('type', 'all');
        $items = [];

        foreach ($this->modelMap() as $type => $meta) {
            if ($filterType !== 'all' && $filterType !== $type) {
                continue;
            }
            $rows = $meta['class']::onlyTrashed()->orderByDesc('deleted_at')->limit(100)->get();
            foreach ($rows as $row) {
                $items[] = [
                    'type' => $type,
                    'type_label' => $meta['label'],
                    'id' => $row->id,
                    'title' => (string) ($row->{$meta['title']} ?? "#{$row->id}"),
                    'deleted_at' => $row->deleted_at?->toISOString(),
                ];
            }
        }

        usort($items, fn ($a, $b) => strcmp((string) $b['deleted_at'], (string) $a['deleted_at']));

        return response()->json([
            'data' => $items,
            'types' => collect($this->modelMap())
                ->map(fn ($m, $k) => ['key' => $k, 'label' => $m['label']])
                ->values(),
        ]);
    }

    public function restore(Request $request, string $type, int $id): JsonResponse
    {
        $map = $this->modelMap();
        if (! isset($map[$type])) {
            return response()->json(['message' => 'Loại dữ liệu không hợp lệ.'], 404);
        }

        $record = $map[$type]['class']::onlyTrashed()->find($id);
        if (! $record) {
            return response()->json(['message' => 'Không tìm thấy mục trong thùng rác.'], 404);
        }

        $title = (string) ($record->{$map[$type]['title']} ?? "#{$id}");
        $record->restore();

        ActivityLogger::log(
            $request,
            'trash.restored',
            "Khôi phục {$map[$type]['label']}: {$title}",
            $type,
            $id
        );

        return response()->json([
            'message' => 'Đã khôi phục dữ liệu thành công.',
        ]);
    }

    public function forceDelete(Request $request, string $type, int $id): JsonResponse
    {
        $map = $this->modelMap();
        if (! isset($map[$type])) {
            return response()->json(['message' => 'Loại dữ liệu không hợp lệ.'], 404);
        }

        $record = $map[$type]['class']::onlyTrashed()->find($id);
        if (! $record) {
            return response()->json(['message' => 'Không tìm thấy mục trong thùng rác.'], 404);
        }

        $title = (string) ($record->{$map[$type]['title']} ?? "#{$id}");
        $record->forceDelete();

        ActivityLogger::log(
            $request,
            'trash.deleted',
            "Xóa vĩnh viễn {$map[$type]['label']}: {$title}",
            $type,
            $id
        );

        return response()->json([
            'message' => 'Đã xóa vĩnh viễn khỏi hệ thống.',
        ]);
    }

    public function empty(Request $request): JsonResponse
    {
        $count = 0;
        foreach ($this->modelMap() as $meta) {
            $count += $meta['class']::onlyTrashed()->forceDelete();
        }

        ActivityLogger::log(
            $request,
            'trash.emptied',
            "Dọn sạch thùng rác ({$count} mục đã xóa vĩnh viễn).",
            'trash'
        );

        return response()->json([
            'message' => "Đã dọn sạch thùng rác ({$count} mục).",
        ]);
    }
}
