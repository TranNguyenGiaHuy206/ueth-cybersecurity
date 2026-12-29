<?php

namespace App\Mail;

use App\Models\ContactMessage;
use App\Models\SiteSetting;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactReplyMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $subjectLabel;
    public ?string $hotline;

    public function __construct(
        public ContactMessage $contactMessage,
        public string $replyBody,
    ) {
        $this->subjectLabel = match ($contactMessage->subject) {
            'pricing' => 'Báo giá giải pháp',
            'partnership' => 'Hợp tác & Đối tác',
            'support' => 'Hỗ trợ kỹ thuật',
            default => 'Liên hệ',
        };
        $this->hotline = SiteSetting::query()->where('key', 'hotline')->value('value');
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Re: [UTEH] {$this->subjectLabel} — Phản hồi từ đội ngũ UTEH",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.contact-reply',
        );
    }
}
