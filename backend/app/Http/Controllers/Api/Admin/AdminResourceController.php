<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ResourceItem;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminResourceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => ResourceItem::query()->orderByDesc('published_at')->orderByDesc('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'in:report,whitepaper,handbook,blog,webinar,case_study,advisory'],
            'title_vi' => ['required', 'string', 'max:255'],
            'title_en' => ['nullable', 'string', 'max:255'],
            'content_vi' => ['nullable', 'string'],
            'content_en' => ['nullable', 'string'],
            'cover_image' => ['nullable', 'string', 'max:255'],
            'file_url' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['boolean'],
            'published_at' => ['nullable', 'date'],
        ]);

        $item = ResourceItem::create($validated);
        ActivityLogger::log($request, 'resource.created', "Đăng tài nguyên mới: {$item->title_vi}", 'resource', $item->id);

        return response()->json([
            'message' => 'Đã thêm tài nguyên mới.',
            'data' => $item,
        ], 201);
    }

    public function update(Request $request, ResourceItem $resource): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'in:report,whitepaper,handbook,blog,webinar,case_study,advisory'],
            'title_vi' => ['required', 'string', 'max:255'],
            'title_en' => ['nullable', 'string', 'max:255'],
            'content_vi' => ['nullable', 'string'],
            'content_en' => ['nullable', 'string'],
            'cover_image' => ['nullable', 'string', 'max:255'],
            'file_url' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['boolean'],
            'published_at' => ['nullable', 'date'],
        ]);

        $resource->update($validated);
        ActivityLogger::log($request, 'resource.updated', "Cập nhật tài nguyên: {$resource->title_vi}", 'resource', $resource->id);

        return response()->json([
            'message' => 'Đã cập nhật tài nguyên.',
            'data' => $resource,
        ]);
    }

    public function destroy(Request $request, ResourceItem $resource): JsonResponse
    {
        $title = $resource->title_vi;
        $id = $resource->id;
        $resource->delete();
        ActivityLogger::log($request, 'resource.deleted', "Chuyển tài nguyên vào thùng rác: {$title}", 'resource', $id);

        return response()->json([
            'message' => 'Đã chuyển tài nguyên vào thùng rác.',
        ]);
    }
}
