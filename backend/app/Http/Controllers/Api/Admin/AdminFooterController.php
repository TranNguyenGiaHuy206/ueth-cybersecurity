<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminFooterController extends Controller
{
    public const DEFAULT_FOOTER = [
        'solutions' => [
            ['label_vi' => 'Công an số', 'label_en' => 'Digital Public Safety', 'href' => '/linh-vuc'],
            ['label_vi' => 'Y tế số', 'label_en' => 'Digital Healthcare', 'href' => '/linh-vuc'],
            ['label_vi' => 'An ninh mạng', 'label_en' => 'Cybersecurity', 'href' => '/linh-vuc'],
            ['label_vi' => 'Chuyển đổi số doanh nghiệp', 'label_en' => 'Enterprise Transformation', 'href' => '/linh-vuc'],
        ],
        'services' => [
            ['label_vi' => 'Tư vấn & khảo sát', 'label_en' => 'Consulting & Assessment', 'href' => '/dang-ky-tu-van'],
            ['label_vi' => 'Triển khai & tích hợp', 'label_en' => 'Deployment & Integration', 'href' => '/dich-vu'],
            ['label_vi' => 'SOC 24/7', 'label_en' => '24/7 SOC', 'href' => '/dich-vu'],
            ['label_vi' => 'Hồ sơ cấp độ ATTT', 'label_en' => 'Security Profiles', 'href' => '/dich-vu'],
        ],
        'resources' => [
            ['label_vi' => 'Blog', 'label_en' => 'Blog', 'href' => '/tai-nguyen'],
            ['label_vi' => 'Báo cáo & Whitepaper', 'label_en' => 'Reports & Whitepapers', 'href' => '/tai-nguyen'],
            ['label_vi' => 'Webinar & sự kiện', 'label_en' => 'Webinars & Events', 'href' => '/tai-nguyen'],
        ],
    ];

    public static function getResolvedFooter(): array
    {
        $raw = SiteSetting::query()->where('key', 'footer_config')->value('value');
        if (! $raw) {
            return self::DEFAULT_FOOTER;
        }
        $decoded = json_decode($raw, true);
        if (! is_array($decoded)) {
            return self::DEFAULT_FOOTER;
        }

        return [
            'solutions' => is_array($decoded['solutions'] ?? null) ? array_values($decoded['solutions']) : self::DEFAULT_FOOTER['solutions'],
            'services' => is_array($decoded['services'] ?? null) ? array_values($decoded['services']) : self::DEFAULT_FOOTER['services'],
            'resources' => is_array($decoded['resources'] ?? null) ? array_values($decoded['resources']) : self::DEFAULT_FOOTER['resources'],
        ];
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => self::getResolvedFooter(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'footer' => ['required', 'array'],
            'footer.solutions' => ['present', 'array'],
            'footer.services' => ['present', 'array'],
            'footer.resources' => ['present', 'array'],
            'footer.*.*.label_vi' => ['required', 'string', 'max:120'],
            'footer.*.*.label_en' => ['nullable', 'string', 'max:120'],
            'footer.*.*.href' => ['required', 'string', 'max:255'],
        ]);

        SiteSetting::updateOrCreate(
            ['key' => 'footer_config'],
            ['value' => json_encode($validated['footer'], JSON_UNESCAPED_UNICODE)]
        );

        ActivityLogger::log($request, 'footer.updated', 'Cập nhật liên kết Menu Chân trang (Footer).', 'footer');

        return response()->json([
            'message' => 'Đã lưu cấu hình menu Footer thành công.',
            'data' => self::getResolvedFooter(),
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        SiteSetting::updateOrCreate(
            ['key' => 'footer_config'],
            ['value' => json_encode(self::DEFAULT_FOOTER, JSON_UNESCAPED_UNICODE)]
        );

        ActivityLogger::log($request, 'footer.reset', 'Khôi phục menu Chân trang (Footer) về mặc định.', 'footer');

        return response()->json([
            'message' => 'Đã khôi phục menu Footer mặc định.',
            'data' => self::DEFAULT_FOOTER,
        ]);
    }
}
