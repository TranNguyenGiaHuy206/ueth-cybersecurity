<?php

namespace App\Mail;

use App\Models\PocRequest;
use App\Models\SiteSetting;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PocRequestConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $referenceCode;
    public string $sectorLabel;
    public ?string $hotline;

    public function __construct(public PocRequest $pocRequest)
    {
        $this->referenceCode = sprintf('POC-%04d', $pocRequest->id);
        $this->sectorLabel = match ($pocRequest->sector) {
            'police' => 'Công an số',
            'health' => 'Y tế số',
            'cyber' => 'An ninh mạng',
            default => $pocRequest->sector,
        };
        $this->hotline = SiteSetting::query()->where('key', 'hotline')->value('value');
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "[UTEH] Xác nhận yêu cầu tư vấn & PoC #{$this->referenceCode}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.poc-confirmation',
        );
    }
}

