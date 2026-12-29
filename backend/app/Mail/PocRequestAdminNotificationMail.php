<?php

namespace App\Mail;

use App\Models\PocRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PocRequestAdminNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $referenceCode;
    public string $sectorLabel;

    public function __construct(public PocRequest $pocRequest)
    {
        $this->referenceCode = sprintf('POC-%04d', $pocRequest->id);
        $this->sectorLabel = match ($pocRequest->sector) {
            'police' => 'Công an số',
            'health' => 'Y tế số',
            'cyber' => 'An ninh mạng',
            default => $pocRequest->sector,
        };
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "[UTEH Admin] Đơn tư vấn & PoC mới #{$this->referenceCode} — {$this->pocRequest->organization}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.poc-admin-notification',
        );
    }
}

