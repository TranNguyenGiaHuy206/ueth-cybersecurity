<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UseCase extends Model
{
    use SoftDeletes;

    protected $table = 'use_cases';

    public $timestamps = false;

    protected $fillable = [
        'tag',
        'title_vi',
        'title_en',
        'description_vi',
        'description_en',
        'content_vi',
        'content_en',
        'slug',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
