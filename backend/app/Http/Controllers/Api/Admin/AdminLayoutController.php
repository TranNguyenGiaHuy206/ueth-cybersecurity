<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminLayoutController extends Controller
{
    public const DEFAULT_LAYOUT = [
        ['id' => 'hero', 'label' => 'Hero đầu trang & Video tổng quan', 'enabled' => true],
        ['id' => 'logos', 'label' => 'Khách hàng & Đối tác công nghệ', 'enabled' => true],
        ['id' => 'banner', 'label' => 'Banner giải pháp tràn viền', 'enabled' => true],
        ['id' => 'featured_resources', 'label' => '3 Tài nguyên tiêu điểm', 'enabled' => true],
        ['id' => 'challenges', 'label' => 'Thách thức chuyển đổi số', 'enabled' => true],
        ['id' => 'sectors', 'label' => 'Giải pháp theo 4 lĩnh vực', 'enabled' => true],
        ['id' => 'testimonials', 'label' => 'Đánh giá khách hàng', 'enabled' => true],
        ['id' => 'demo', 'label' => 'Đăng ký tư vấn & PoC (#demo)', 'enabled' => true],
        ['id' => 'use_cases', 'label' => '8 Ca ứng dụng thực tế', 'enabled' => true],
        ['id' => 'posts', 'label' => 'Tài nguyên & Tin tức', 'enabled' => true],
        ['id' => 'faq', 'label' => 'Câu hỏi thường gặp (FAQ)', 'enabled' => true],
        ['id' => 'next_step', 'label' => 'Dải kêu gọi hành động cuối trang', 'enabled' => true],
    ];

    public static function getResolvedLayout(): array
    {
        $raw = SiteSetting::query()->where('key', 'homepage_layout')->value('value');
        if (! $raw) {
            return self::DEFAULT_LAYOUT;
        }

        $decoded = json_decode($raw, true);
        if (! is_array($decoded) || empty($decoded)) {
            return self::DEFAULT_LAYOUT;
        }

        $defaultsById = collect(self::DEFAULT_LAYOUT)->keyBy('id');
        $seen = [];
        $result = [];

        foreach ($decoded as $item) {
            $id = $item['id'] ?? null;
            if (! $id || ! $defaultsById->has($id) || isset($seen[$id])) {
                continue;
            }
            $seen[$id] = true;
            $result[] = [
                'id' => $id,
                'label' => $defaultsById[$id]['label'],
                'enabled' => (bool) ($item['enabled'] ?? true),
            ];
        }

        // Ensure any newly introduced sections are always appended
        foreach (self::DEFAULT_LAYOUT as $defaultItem) {
            if (! isset($seen[$defaultItem['id']])) {
                $result[] = $defaultItem;
            }
        }

        return $result;
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => self::getResolvedLayout(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validIds = array_column(self::DEFAULT_LAYOUT, 'id');

        $validated = $request->validate([
            'sections' => ['required', 'array', 'min:1'],
            'sections.*.id' => ['required', 'string', 'in:' . implode(',', $validIds)],
            'sections.*.enabled' => ['required', 'boolean'],
        ]);

        $defaultsById = collect(self::DEFAULT_LAYOUT)->keyBy('id');
        $normalized = [];
        $seen = [];

        foreach ($validated['sections'] as $section) {
            $id = $section['id'];
            if (isset($seen[$id])) continue;
            $seen[$id] = true;
            $normalized[] = [
                'id' => $id,
                'label' => $defaultsById[$id]['label'],
                'enabled' => (bool) $section['enabled'],
            ];
        }

        foreach (self::DEFAULT_LAYOUT as $defaultItem) {
            if (! isset($seen[$defaultItem['id']])) {
                $normalized[] = $defaultItem;
            }
        }

        SiteSetting::updateOrCreate(
            ['key' => 'homepage_layout'],
            ['value' => json_encode($normalized, JSON_UNESCAPED_UNICODE)]
        );

        ActivityLogger::log($request, 'layout.updated', 'Cập nhật bố cục & thứ tự các khối trang chủ.', 'layout');

        return response()->json([
            'message' => 'Đã lưu bố cục trang chủ thành công.',
            'data' => $normalized,
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        SiteSetting::updateOrCreate(
            ['key' => 'homepage_layout'],
            ['value' => json_encode(self::DEFAULT_LAYOUT, JSON_UNESCAPED_UNICODE)]
        );

        ActivityLogger::log($request, 'layout.reset', 'Khôi phục bố cục trang chủ về mặc định.', 'layout');

        return response()->json([
            'message' => 'Đã khôi phục bố cục trang chủ mặc định.',
            'data' => self::DEFAULT_LAYOUT,
        ]);
    }
}
