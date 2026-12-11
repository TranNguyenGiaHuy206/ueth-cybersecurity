<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $table = 'testimonials';

    public $timestamps = false;

    protected $fillable = [
        'quote_vi',
        'quote_en',
        'author_name',
        'author_role',
        'consent_approved',
        'sort_order',
    ];

    protected $casts = [
        'consent_approved' => 'boolean',
        'sort_order' => 'integer',
    ];
}
