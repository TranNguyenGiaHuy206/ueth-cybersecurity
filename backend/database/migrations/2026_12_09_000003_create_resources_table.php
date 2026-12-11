<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('resources', function (Blueprint $table) {
            $table->id();
            $table->enum('category', ['report', 'whitepaper', 'handbook', 'blog', 'webinar', 'case_study', 'advisory']);
            $table->string('title_vi', 255);
            $table->string('title_en', 255)->nullable();
            $table->string('cover_image', 255)->nullable();
            $table->string('file_url', 255)->nullable();
            $table->boolean('is_featured')->default(false);
            $table->date('published_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('resources');
    }
};
