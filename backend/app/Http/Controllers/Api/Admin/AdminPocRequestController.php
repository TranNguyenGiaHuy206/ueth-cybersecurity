<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\PocRequest;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminPocRequestController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = PocRequest::query()->latest();

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        if ($sector = $request->query('sector')) {
            $query->where('sector', $sector);
        }

        if ($q = trim((string) $request->query('q', ''))) {
            $like = '%' . $q . '%';
            $query->where(function ($builder) use ($like) {
                $builder->where('full_name', 'like', $like)
                    ->orWhere('organization', 'like', $like)
                    ->orWhere('email', 'like', $like)
                    ->orWhere('assigned_to', 'like', $like)
                    ->orWhere('consultation_note', 'like', $like);
            });
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function update(Request $request, PocRequest $pocRequest): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'required', 'in:new,contacted,poc_scheduled'],
            'assigned_to' => ['sometimes', 'nullable', 'string', 'max:120'],
            'scheduled_at' => ['sometimes', 'nullable', 'date'],
            'consultation_note' => ['sometimes', 'nullable', 'string', 'max:3000'],
        ]);

        if (array_key_exists('assigned_to', $validated)) {
            $validated['assigned_to'] = trim((string) ($validated['assigned_to'] ?? '')) ?: null;
        }
        if (array_key_exists('consultation_note', $validated)) {
            $validated['consultation_note'] = trim((string) ($validated['consultation_note'] ?? '')) ?: null;
        }

        $pocRequest->update($validated);
        ActivityLogger::log($request, 'poc.updated', "Cập nhật đơn PoC: {$pocRequest->full_name} ({$pocRequest->status})", 'poc_request', $pocRequest->id);

        return response()->json([
            'message' => 'Đã cập nhật thông tin xử lý đơn PoC.',
            'data' => $pocRequest,
        ]);
    }

    public function destroy(Request $request, PocRequest $pocRequest): JsonResponse
    {
        $name = $pocRequest->full_name;
        $id = $pocRequest->id;
        $pocRequest->delete();
        ActivityLogger::log($request, 'poc.deleted', "Chuyển đơn PoC vào thùng rác: {$name}", 'poc_request', $id);

        return response()->json([
            'message' => 'Đã chuyển đơn đăng ký PoC vào thùng rác.',
        ]);
    }
}
