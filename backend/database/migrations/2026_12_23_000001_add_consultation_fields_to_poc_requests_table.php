<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('poc_requests', function (Blueprint $table) {
            $table->string('assigned_to', 120)->nullable()->after('status');
            $table->dateTime('scheduled_at')->nullable()->after('assigned_to');
            $table->text('consultation_note')->nullable()->after('scheduled_at');
        });
    }

    public function down(): void
    {
        Schema::table('poc_requests', function (Blueprint $table) {
            $table->dropColumn(['assigned_to', 'scheduled_at', 'consultation_note']);
        });
    }
};
