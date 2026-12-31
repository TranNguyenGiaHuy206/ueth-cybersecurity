<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminPartnerController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Partner::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'type' => ['required', 'in:customer,partner'],
            'logo_url' => ['nullable', 'string', 'max:255'],
            'is_active' => ['boolean'],
        ]);

        $nextOrder = ((int) Partner::query()->max('sort_order')) + 1;

        $partner = Partner::create([
            'name' => $validated['name'],
            'type' => $validated['type'],
            'logo_url' => $validated['logo_url'] ?? null,
            'sort_order' => $nextOrder,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        ActivityLogger::log($request, 'partner.created', "Thêm đối tác: {$partner->name}", 'partner', $partner->id);

        return response()->json([
            'message' => 'Đã thêm khách hàng / đối tác.',
            'data' => $partner,
        ], 201);
    }

    public function update(Request $request, Partner $partner): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'type' => ['required', 'in:customer,partner'],
            'logo_url' => ['nullable', 'string', 'max:255'],
            'is_active' => ['boolean'],
        ]);

        $partner->update($validated);
        ActivityLogger::log($request, 'partner.updated', "Cập nhật đối tác: {$partner->name}", 'partner', $partner->id);

        return response()->json([
            'message' => 'Đã cập nhật thông tin đối tác.',
            'data' => $partner,
        ]);
    }

    public function destroy(Request $request, Partner $partner): JsonResponse
    {
        $name = $partner->name;
        $id = $partner->id;
        $partner->delete();

        // Re-sequence sort_order cleanly 1..N after deletion
        $remaining = Partner::query()->orderBy('sort_order')->orderBy('id')->get();
        foreach ($remaining as $index => $item) {
            $item->update(['sort_order' => $index + 1]);
        }

        ActivityLogger::log($request, 'partner.deleted', "Chuyển đối tác vào thùng rác: {$name}", 'partner', $id);

        return response()->json([
            'message' => 'Đã chuyển khách hàng / đối tác vào thùng rác.',
        ]);
    }
}
