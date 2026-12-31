<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminTestimonialController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Testimonial::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:150'],
            'author_role' => ['required', 'string', 'max:200'],
            'quote_vi' => ['required', 'string', 'max:2000'],
            'quote_en' => ['nullable', 'string', 'max:2000'],
            'consent_approved' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $nextOrder = isset($validated['sort_order'])
            ? (int) $validated['sort_order']
            : ((int) Testimonial::query()->max('sort_order')) + 1;

        $item = Testimonial::create([
            'author_name' => trim($validated['author_name']),
            'author_role' => trim($validated['author_role']),
            'quote_vi' => trim($validated['quote_vi']),
            'quote_en' => isset($validated['quote_en']) && trim($validated['quote_en']) !== ''
                ? trim($validated['quote_en'])
                : null,
            'consent_approved' => (bool) ($validated['consent_approved'] ?? true),
            'sort_order' => $nextOrder,
        ]);

        ActivityLogger::log(
            $request,
            'testimonial.created',
            "Thêm phản hồi khách hàng: {$item->author_name}",
            'testimonial',
            $item->id
        );

        return response()->json([
            'message' => 'Đã thêm phản hồi khách hàng mới.',
            'data' => $item,
        ], 201);
    }

    public function update(Request $request, Testimonial $testimonial): JsonResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:150'],
            'author_role' => ['required', 'string', 'max:200'],
            'quote_vi' => ['required', 'string', 'max:2000'],
            'quote_en' => ['nullable', 'string', 'max:2000'],
            'consent_approved' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $testimonial->update([
            'author_name' => trim($validated['author_name']),
            'author_role' => trim($validated['author_role']),
            'quote_vi' => trim($validated['quote_vi']),
            'quote_en' => isset($validated['quote_en']) && trim($validated['quote_en']) !== ''
                ? trim($validated['quote_en'])
                : null,
            'consent_approved' => (bool) ($validated['consent_approved'] ?? false),
            'sort_order' => (int) ($validated['sort_order'] ?? $testimonial->sort_order),
        ]);

        ActivityLogger::log(
            $request,
            'testimonial.updated',
            "Cập nhật phản hồi khách hàng: {$testimonial->author_name}",
            'testimonial',
            $testimonial->id
        );

        return response()->json([
            'message' => 'Đã cập nhật phản hồi khách hàng.',
            'data' => $testimonial,
        ]);
    }

    public function destroy(Request $request, Testimonial $testimonial): JsonResponse
    {
        $author = $testimonial->author_name;
        $id = $testimonial->id;
        $testimonial->delete();

        ActivityLogger::log(
            $request,
            'testimonial.deleted',
            "Chuyển phản hồi khách hàng vào thùng rác: {$author}",
            'testimonial',
            $id
        );

        return response()->json([
            'message' => 'Đã chuyển phản hồi khách hàng vào thùng rác.',
        ]);
    }
}
