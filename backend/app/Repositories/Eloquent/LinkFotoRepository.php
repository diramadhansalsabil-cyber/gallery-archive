<?php

namespace App\Repositories\Eloquent;

use App\Models\LinkFoto;
use App\Repositories\Contracts\LinkFotoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class LinkFotoRepository implements LinkFotoRepositoryInterface
{
    public function paginate(int $perPage = 15, ?int $folderId = null): LengthAwarePaginator
    {
        $query = LinkFoto::query()->with('folder')->latest();

        if ($folderId !== null) {
            $query->where('folder_id', $folderId);
        }

        return $query->paginate($perPage);
    }

    public function findById(int $id): ?LinkFoto
    {
        return LinkFoto::query()->with('folder')->find($id);
    }

    public function findByFolderId(int $folderId): Collection
    {
        return LinkFoto::query()
            ->where('folder_id', $folderId)
            ->orderBy('nama_link')
            ->get();
    }

    public function create(array $data): LinkFoto
    {
        return LinkFoto::query()->create($data)->load('folder');
    }

    public function update(LinkFoto $link, array $data): LinkFoto
    {
        $link->update($data);

        return $link->fresh(['folder']) ?? $link;
    }

    public function delete(LinkFoto $link): bool
    {
        return (bool) $link->delete();
    }

    public function count(): int
    {
        return LinkFoto::query()->count();
    }

    public function search(string $query): Collection
    {
        $term = '%'.mb_strtolower($query).'%';

        return LinkFoto::query()
            ->with('folder')
            ->whereRaw('LOWER(nama_link) LIKE ?', [$term])
            ->orWhereRaw('LOWER(url_drive) LIKE ?', [$term])
            ->orderBy('nama_link')
            ->get();
    }
}
