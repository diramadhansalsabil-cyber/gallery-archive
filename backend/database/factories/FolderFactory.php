<?php

namespace Database\Factories;

use App\Models\Folder;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Folder>
 */
class FolderFactory extends Factory
{
    protected $model = Folder::class;

    public function definition(): array
    {
        return [
            'nama_folder' => fake()->unique()->words(3, true),
            'deskripsi' => fake()->optional()->sentence(),
        ];
    }
}
