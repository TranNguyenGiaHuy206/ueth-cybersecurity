<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UseCase extends Model
{
    protected $table = 'use_cases';

    public $timestamps = false;

    protected $fillable = [
        'tag',
        'title_vi',
        'description_vi',
        'slug',
        'sort_order',
    ];

    protected $casts = [
        'sort_order' => 'integer',
    ];
}
