<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('poc_requests', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 150);
            $table->string('organization', 200);
            $table->string('email', 150);
            $table->enum('sector', ['police', 'health', 'cyber']);
            $table->boolean('consent_accepted')->default(false);
            $table->enum('status', ['new', 'contacted', 'poc_scheduled'])->default('new');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('poc_requests');
    }
};
