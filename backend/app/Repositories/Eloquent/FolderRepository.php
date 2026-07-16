<?php

namespace App\Repositories\Eloquent;

use App\Models\Folder;
use App\Repositories\Contracts\FolderRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class FolderRepository implements FolderRepositoryInterface
{
    public function paginate(int $perPage = 15): LengthAwarePaginator
    {
        return Folder::query()
            ->withCount('links')
            ->latest()
            ->paginate($perPage);
    }

    public function allWithLinksCount(): Collection
    {
        return Folder::query()
            ->withCount('links')
            ->orderBy('nama_folder')
            ->get();
    }

    public function findById(int $id): ?Folder
    {
        return Folder::query()->withCount('links')->find($id);
    }

    public function findByIdWithLinks(int $id): ?Folder
    {
        return Folder::query()
            ->with(['links' => fn ($q) => $q->orderBy('nama_link')])
            ->withCount('links')
            ->find($id);
    }

    public function create(array $data): Folder
    {
        return Folder::query()->create($data);
    }

    public function update(Folder $folder, array $data): Folder
    {
        $folder->update($data);

        return $folder->fresh(['links']) ?? $folder;
    }

    public function delete(Folder $folder): bool
    {
        return (bool) $folder->delete();
    }

    public function count(): int
    {
        return Folder::query()->count();
    }

    public function search(string $query): Collection
    {
        $term = '%'.mb_strtolower($query).'%';

        return Folder::query()
            ->withCount('links')
            ->whereRaw('LOWER(nama_folder) LIKE ?', [$term])
            ->orWhereRaw('LOWER(COALESCE(deskripsi, \'\')) LIKE ?', [$term])
            ->orderBy('nama_folder')
            ->get();
    }
}
