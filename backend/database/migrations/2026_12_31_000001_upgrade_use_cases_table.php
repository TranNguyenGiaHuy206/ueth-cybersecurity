<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('use_cases', function (Blueprint $table) {
            if (! Schema::hasColumn('use_cases', 'title_en')) {
                $table->string('title_en', 200)->nullable()->after('title_vi');
            }
            if (! Schema::hasColumn('use_cases', 'description_en')) {
                $table->text('description_en')->nullable()->after('description_vi');
            }
            if (! Schema::hasColumn('use_cases', 'content_vi')) {
                $table->longText('content_vi')->nullable()->after('description_en');
            }
            if (! Schema::hasColumn('use_cases', 'content_en')) {
                $table->longText('content_en')->nullable()->after('content_vi');
            }
            if (! Schema::hasColumn('use_cases', 'is_active')) {
                $table->boolean('is_active')->default(true)->after('sort_order');
            }
            if (! Schema::hasColumn('use_cases', 'deleted_at')) {
                $table->softDeletes();
            }
        });
    }

    public function down(): void
    {
        Schema::table('use_cases', function (Blueprint $table) {
            foreach (['title_en', 'description_en', 'content_vi', 'content_en', 'is_active'] as $col) {
                if (Schema::hasColumn('use_cases', $col)) {
                    $table->dropColumn($col);
                }
            }
            if (Schema::hasColumn('use_cases', 'deleted_at')) {
                $table->dropSoftDeletes();
            }
        });
    }
};
