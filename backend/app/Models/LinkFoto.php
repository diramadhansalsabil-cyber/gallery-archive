<?php

namespace App\Models;

use Database\Factories\LinkFotoFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LinkFoto extends Model
{
    /** @use HasFactory<LinkFotoFactory> */
    use HasFactory;

    protected $table = 'link_fotos';

    protected $fillable = [
        'folder_id',
        'nama_link',
        'url_drive',
    ];

    public function folder(): BelongsTo
    {
        return $this->belongsTo(Folder::class, 'folder_id');
    }
}
