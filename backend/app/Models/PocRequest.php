<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PocRequest extends Model
{
    use SoftDeletes;

    protected $table = 'poc_requests';

    protected $fillable = [
        'user_id',
        'full_name',
        'organization',
        'email',
        'sector',
        'consent_accepted',
        'status',
        'assigned_to',
        'scheduled_at',
        'consultation_note',
    ];

    protected $casts = [
        'consent_accepted' => 'boolean',
        'scheduled_at' => 'datetime',
    ];
}
