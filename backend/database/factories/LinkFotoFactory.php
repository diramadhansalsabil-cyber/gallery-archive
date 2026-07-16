<?php

namespace Database\Factories;

use App\Models\Folder;
use App\Models\LinkFoto;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LinkFoto>
 */
class LinkFotoFactory extends Factory
{
    protected $model = LinkFoto::class;

    public function definition(): array
    {
        return [
            'folder_id' => Folder::factory(),
            'nama_link' => fake()->words(3, true),
            'url_drive' => 'https://drive.google.com/drive/folders/'.fake()->regexify('[A-Za-z0-9]{33}'),
        ];
    }
}
