<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PocRequest extends Model
{
    protected $table = 'poc_requests';

    protected $fillable = [
        'user_id',
        'full_name',
        'organization',
        'email',
        'sector',
        'consent_accepted',
        'status',
    ];

    protected $casts = [
        'consent_accepted' => 'boolean',
    ];
}
