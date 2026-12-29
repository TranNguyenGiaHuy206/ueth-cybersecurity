<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ContactReplyMail;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class AdminContactMessageController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = ContactMessage::query()->latest();

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        if ($subject = $request->query('subject')) {
            $query->where('subject', $subject);
        }

        if ($q = trim((string) $request->query('q', ''))) {
            $query->where(function ($sub) use ($q) {
                $sub->where('full_name', 'like', "%{$q}%")
                    ->orWhere('email', 'like', "%{$q}%")
                    ->orWhere('phone', 'like', "%{$q}%")
                    ->orWhere('message', 'like', "%{$q}%");
            });
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function update(Request $request, ContactMessage $contactMessage): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,read,replied'],
        ]);

        $contactMessage->update(['status' => $validated['status']]);

        return response()->json([
            'message' => 'Đã cập nhật trạng thái tin nhắn liên hệ.',
            'data' => $contactMessage,
        ]);
    }

    public function reply(Request $request, ContactMessage $contactMessage): JsonResponse
    {
        $validated = $request->validate([
            'reply_message' => ['required', 'string', 'min:5', 'max:3000'],
        ], [
            'reply_message.required' => 'Vui lòng nhập nội dung phản hồi.',
            'reply_message.min' => 'Nội dung phản hồi cần ít nhất 5 ký tự.',
        ]);

        Mail::to($contactMessage->email)->send(
            new ContactReplyMail($contactMessage, trim($validated['reply_message']))
        );

        $contactMessage->update(['status' => 'replied']);

        return response()->json([
            'message' => "Đã gửi phản hồi qua email tới {$contactMessage->email}.",
            'data' => $contactMessage,
        ]);
    }

    public function destroy(ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->delete();

        return response()->json([
            'message' => 'Đã xóa tin nhắn liên hệ.',
        ]);
    }
}
