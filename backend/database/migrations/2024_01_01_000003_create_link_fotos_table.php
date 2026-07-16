<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('link_fotos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('folder_id')
                ->constrained('folders')
                ->cascadeOnDelete();
            $table->string('nama_link');
            $table->string('url_drive');
            $table->timestamps();

            $table->index('nama_link');
            $table->index('folder_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('link_fotos');
    }
};
