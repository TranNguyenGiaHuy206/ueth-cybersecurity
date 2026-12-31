<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ResourceItem extends Model
{
    use SoftDeletes;

    protected $table = 'resources';

    public $timestamps = false;

    protected $fillable = [
        'category',
        'title_vi',
        'title_en',
        'content_vi',
        'content_en',
        'cover_image',
        'file_url',
        'is_featured',
        'published_at',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'published_at' => 'date:Y-m-d',
    ];
}
