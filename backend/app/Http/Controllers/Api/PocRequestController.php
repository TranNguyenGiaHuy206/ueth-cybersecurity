<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePocRequest;
use App\Mail\PocRequestAdminNotificationMail;
use App\Mail\PocRequestConfirmationMail;
use App\Models\PocRequest;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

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

        $referenceCode = sprintf('POC-%04d', $pocRequest->id);
        $emailSent = false;

        try {
            // 1. Send confirmation email to the customer
            Mail::to($pocRequest->email)->send(new PocRequestConfirmationMail($pocRequest));
            $emailSent = true;
        } catch (\Throwable $e) {
            Log::warning("Failed to send customer confirmation email for #{$referenceCode}: {$e->getMessage()}");
        }

        try {
            // 2. Notify internal admin/sales email (separate try/catch so Mailtrap free-tier burst limits don't fail customer confirmation)
            $adminEmail = env('MAIL_ADMIN_ADDRESS')
                ?: SiteSetting::query()->where('key', 'contact_email')->value('value');

            if ($adminEmail && filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
                Mail::to($adminEmail)->send(new PocRequestAdminNotificationMail($pocRequest));
            }
        } catch (\Throwable $e) {
            Log::warning("Failed to send admin notification email for #{$referenceCode}: {$e->getMessage()}");
        }

        return response()->json([
            'message' => 'Đã ghi nhận yêu cầu tư vấn & PoC thành công. Đội ngũ chuyên gia UTEH sẽ liên hệ trong vòng 2 giờ làm việc.',
            'reference_code' => $referenceCode,
            'email_sent' => $emailSent,
            'data' => $pocRequest,
        ], 201);
    }
}
