<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\UseCase;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminUseCaseController extends Controller
{
    private function makeUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'use-case';
        $slug = $base;
        $counter = 2;

        while (
            UseCase::withTrashed()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => UseCase::query()->orderBy('sort_order')->orderByDesc('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'tag' => ['required', 'string', 'max:60'],
            'title_vi' => ['required', 'string', 'max:200'],
            'title_en' => ['nullable', 'string', 'max:200'],
            'description_vi' => ['required', 'string', 'max:600'],
            'description_en' => ['nullable', 'string', 'max:600'],
            'content_vi' => ['nullable', 'string'],
            'content_en' => ['nullable', 'string'],
            'slug' => ['nullable', 'string', 'max:180'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $rawSlug = trim((string) ($validated['slug'] ?? ''));
        $slug = $this->makeUniqueSlug($rawSlug !== '' ? $rawSlug : $validated['title_vi']);
        $nextOrder = isset($validated['sort_order'])
            ? (int) $validated['sort_order']
            : ((int) UseCase::query()->max('sort_order')) + 1;

        $item = UseCase::create([
            'tag' => trim($validated['tag']),
            'title_vi' => trim($validated['title_vi']),
            'title_en' => isset($validated['title_en']) && trim($validated['title_en']) !== ''
                ? trim($validated['title_en'])
                : null,
            'description_vi' => trim($validated['description_vi']),
            'description_en' => isset($validated['description_en']) && trim($validated['description_en']) !== ''
                ? trim($validated['description_en'])
                : null,
            'content_vi' => isset($validated['content_vi']) && trim($validated['content_vi']) !== ''
                ? trim($validated['content_vi'])
                : null,
            'content_en' => isset($validated['content_en']) && trim($validated['content_en']) !== ''
                ? trim($validated['content_en'])
                : null,
            'slug' => $slug,
            'sort_order' => $nextOrder,
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        ActivityLogger::log(
            $request,
            'use_case.created',
            "Thêm ca ứng dụng thực tế: {$item->title_vi} ({$item->tag})",
            'use_case',
            $item->id
        );

        return response()->json([
            'message' => 'Đã thêm bài viết ứng dụng thực tế mới.',
            'data' => $item,
        ], 201);
    }

    public function update(Request $request, UseCase $useCase): JsonResponse
    {
        $validated = $request->validate([
            'tag' => ['required', 'string', 'max:60'],
            'title_vi' => ['required', 'string', 'max:200'],
            'title_en' => ['nullable', 'string', 'max:200'],
            'description_vi' => ['required', 'string', 'max:600'],
            'description_en' => ['nullable', 'string', 'max:600'],
            'content_vi' => ['nullable', 'string'],
            'content_en' => ['nullable', 'string'],
            'slug' => ['nullable', 'string', 'max:180'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $rawSlug = trim((string) ($validated['slug'] ?? ''));
        $slug = $rawSlug !== ''
            ? $this->makeUniqueSlug($rawSlug, $useCase->id)
            : $useCase->slug;

        $useCase->update([
            'tag' => trim($validated['tag']),
            'title_vi' => trim($validated['title_vi']),
            'title_en' => isset($validated['title_en']) && trim($validated['title_en']) !== ''
                ? trim($validated['title_en'])
                : null,
            'description_vi' => trim($validated['description_vi']),
            'description_en' => isset($validated['description_en']) && trim($validated['description_en']) !== ''
                ? trim($validated['description_en'])
                : null,
            'content_vi' => isset($validated['content_vi']) && trim($validated['content_vi']) !== ''
                ? trim($validated['content_vi'])
                : null,
            'content_en' => isset($validated['content_en']) && trim($validated['content_en']) !== ''
                ? trim($validated['content_en'])
                : null,
            'slug' => $slug,
            'sort_order' => (int) ($validated['sort_order'] ?? $useCase->sort_order),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        ActivityLogger::log(
            $request,
            'use_case.updated',
            "Cập nhật ca ứng dụng thực tế: {$useCase->title_vi}",
            'use_case',
            $useCase->id
        );

        return response()->json([
            'message' => 'Đã cập nhật bài viết ứng dụng thực tế.',
            'data' => $useCase,
        ]);
    }

    public function destroy(Request $request, UseCase $useCase): JsonResponse
    {
        $title = $useCase->title_vi;
        $id = $useCase->id;
        $useCase->delete();

        ActivityLogger::log(
            $request,
            'use_case.deleted',
            "Chuyển ca ứng dụng vào thùng rác: {$title}",
            'use_case',
            $id
        );

        return response()->json([
            'message' => 'Đã chuyển bài viết vào thùng rác.',
        ]);
    }
}
