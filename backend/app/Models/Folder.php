<?php

namespace App\Models;

use Database\Factories\FolderFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Folder extends Model
{
    /** @use HasFactory<FolderFactory> */
    use HasFactory;

    protected $fillable = [
        'nama_folder',
        'deskripsi',
    ];

    public function links(): HasMany
    {
        return $this->hasMany(LinkFoto::class, 'folder_id');
    }
}
