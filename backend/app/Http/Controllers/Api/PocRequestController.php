<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePocRequest;
use App\Models\PocRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class PocRequestController extends Controller
{
    public function store(StorePocRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $userId = null;
        if ($token = $request->bearerToken()) {
            $user = User::query()->where('api_token', hash('sha256', $token))->first();
            $userId = $user?->id;
        }

        $pocRequest = PocRequest::create([
            'user_id' => $userId,
            'full_name' => $validated['full_name'],
            'organization' => $validated['organization'],
            'email' => $validated['email'],
            'sector' => $validated['sector'],
            'consent_accepted' => true,
            'status' => 'new',
        ]);

        return response()->json([
            'message' => 'Đã ghi nhận yêu cầu tư vấn & PoC thành công. Đội ngũ chuyên gia UTEH sẽ liên hệ trong thời gian sớm nhất.',
            'data' => $pocRequest,
        ], 201);
    }
}
