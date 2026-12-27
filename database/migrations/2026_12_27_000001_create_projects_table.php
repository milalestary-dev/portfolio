<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('slug', 180)->unique();
            $table->string('category', 30);
            $table->text('summary');
            $table->text('problem')->nullable();
            $table->text('solution')->nullable();
            $table->longText('content')->nullable();
            $table->string('role', 100);
            $table->string('timeline', 100)->nullable();
            $table->char('year', 4);
            $table->json('tech_stack');
            $table->string('thumbnail_path', 255);
            $table->string('demo_url', 255)->nullable();
            $table->string('repo_url', 255)->nullable();
            $table->string('figma_url', 255)->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
