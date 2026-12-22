<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePocRequest;
use App\Models\PocRequest;
use Illuminate\Http\JsonResponse;

class PocRequestController extends Controller
{
    public function store(StorePocRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $pocRequest = PocRequest::create([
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
