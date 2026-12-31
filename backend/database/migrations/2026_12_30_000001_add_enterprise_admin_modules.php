<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('activity_logs')) {
            Schema::create('activity_logs', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('user_id')->nullable()->index();
                $table->string('user_name', 120)->nullable();
                $table->string('user_role', 40)->nullable();
                $table->string('action', 60)->index();
                $table->string('target_type', 60)->nullable();
                $table->string('target_id', 60)->nullable();
                $table->string('description', 500);
                $table->string('ip_address', 64)->nullable();
                $table->timestamp('created_at')->useCurrent()->index();
            });
        }

        if (! Schema::hasTable('faqs')) {
            Schema::create('faqs', function (Blueprint $table) {
                $table->id();
                $table->string('category', 80)->default('Chung');
                $table->string('question_vi', 300);
                $table->text('answer_vi');
                $table->string('question_en', 300)->nullable();
                $table->text('answer_en')->nullable();
                $table->unsignedInteger('sort_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
            });
        }

        if (! Schema::hasTable('roles')) {
            Schema::create('roles', function (Blueprint $table) {
                $table->id();
                $table->string('slug', 50)->unique();
                $table->string('name', 120);
                $table->string('description', 300)->nullable();
                $table->json('permissions');
                $table->boolean('is_system')->default(false);
                $table->timestamps();
            });
        }

        foreach (['resources', 'poc_requests', 'contact_messages', 'partners'] as $tbl) {
            if (Schema::hasTable($tbl) && ! Schema::hasColumn($tbl, 'deleted_at')) {
                Schema::table($tbl, function (Blueprint $table) {
                    $table->softDeletes();
                });
            }
        }
    }

    public function down(): void
    {
        foreach (['resources', 'poc_requests', 'contact_messages', 'partners'] as $tbl) {
            if (Schema::hasTable($tbl) && Schema::hasColumn($tbl, 'deleted_at')) {
                Schema::table($tbl, function (Blueprint $table) {
                    $table->dropSoftDeletes();
                });
            }
        }

        Schema::dropIfExists('roles');
        Schema::dropIfExists('faqs');
        Schema::dropIfExists('activity_logs');
    }
};
