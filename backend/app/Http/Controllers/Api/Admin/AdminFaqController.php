<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminFaqController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Faq::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['nullable', 'string', 'max:80'],
            'question_vi' => ['required', 'string', 'max:300'],
            'answer_vi' => ['required', 'string', 'max:3000'],
            'question_en' => ['nullable', 'string', 'max:300'],
            'answer_en' => ['nullable', 'string', 'max:3000'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $faq = Faq::create([
            'category' => trim((string) ($validated['category'] ?? '')) ?: 'Chung',
            'question_vi' => trim($validated['question_vi']),
            'answer_vi' => trim($validated['answer_vi']),
            'question_en' => isset($validated['question_en']) ? trim($validated['question_en']) : null,
            'answer_en' => isset($validated['answer_en']) ? trim($validated['answer_en']) : null,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        ActivityLogger::log($request, 'faq.created', "Thêm FAQ: {$faq->question_vi}", 'faq', $faq->id);

        return response()->json([
            'message' => 'Đã thêm câu hỏi thường gặp.',
            'data' => $faq,
        ], 201);
    }

    public function update(Request $request, Faq $faq): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['nullable', 'string', 'max:80'],
            'question_vi' => ['required', 'string', 'max:300'],
            'answer_vi' => ['required', 'string', 'max:3000'],
            'question_en' => ['nullable', 'string', 'max:300'],
            'answer_en' => ['nullable', 'string', 'max:3000'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $faq->update([
            'category' => trim((string) ($validated['category'] ?? '')) ?: 'Chung',
            'question_vi' => trim($validated['question_vi']),
            'answer_vi' => trim($validated['answer_vi']),
            'question_en' => isset($validated['question_en']) ? trim($validated['question_en']) : null,
            'answer_en' => isset($validated['answer_en']) ? trim($validated['answer_en']) : null,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        ActivityLogger::log($request, 'faq.updated', "Cập nhật FAQ: {$faq->question_vi}", 'faq', $faq->id);

        return response()->json([
            'message' => 'Đã cập nhật câu hỏi thường gặp.',
            'data' => $faq,
        ]);
    }

    public function destroy(Request $request, Faq $faq): JsonResponse
    {
        $q = $faq->question_vi;
        $id = $faq->id;
        $faq->delete();

        ActivityLogger::log($request, 'faq.deleted', "Chuyển FAQ vào thùng rác: {$q}", 'faq', $id);

        return response()->json([
            'message' => 'Đã chuyển câu hỏi vào thùng rác.',
        ]);
    }
}
