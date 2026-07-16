<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('folders', function (Blueprint $table) {
            $table->id();
            $table->string('nama_folder');
            $table->text('deskripsi')->nullable();
            $table->timestamps();

            $table->index('nama_folder');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('folders');
    }
};
