<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\PocRequest;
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
                    ->orWhere('email', 'like', $like);
            });
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function update(Request $request, PocRequest $pocRequest): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,contacted,poc_scheduled'],
        ]);

        $pocRequest->update($validated);

        return response()->json([
            'message' => 'Đã cập nhật trạng thái đơn PoC.',
            'data' => $pocRequest,
        ]);
    }

    public function destroy(PocRequest $pocRequest): JsonResponse
    {
        $pocRequest->delete();

        return response()->json([
            'message' => 'Đã xóa đơn đăng ký PoC.',
        ]);
    }
}
