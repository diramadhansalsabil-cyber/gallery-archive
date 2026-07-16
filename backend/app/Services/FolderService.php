<?php

namespace App\Services;

use App\Models\Folder;
use App\Repositories\Contracts\FolderRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;

class FolderService
{
    public function __construct(
        private readonly FolderRepositoryInterface $folderRepository
    ) {}

    public function paginate(int $perPage = 15): LengthAwarePaginator
    {
        return $this->folderRepository->paginate($perPage);
    }

    public function all(): Collection
    {
        return $this->folderRepository->allWithLinksCount();
    }

    public function find(int $id): Folder
    {
        $folder = $this->folderRepository->findById($id);

        if (! $folder) {
            abort(404, 'Folder tidak ditemukan.');
        }

        return $folder;
    }

    public function findWithLinks(int $id): Folder
    {
        $folder = $this->folderRepository->findByIdWithLinks($id);

        if (! $folder) {
            abort(404, 'Folder tidak ditemukan.');
        }

        return $folder;
    }

    public function create(array $data): Folder
    {
        $folder = $this->folderRepository->create($data);
        $this->clearCache();

        return $folder->loadCount('links');
    }

    public function update(int $id, array $data): Folder
    {
        $folder = $this->find($id);
        $updated = $this->folderRepository->update($folder, $data);
        $this->clearCache();

        return $updated->loadCount('links');
    }

    public function delete(int $id): bool
    {
        $folder = $this->find($id);
        $result = $this->folderRepository->delete($folder);
        $this->clearCache();

        return $result;
    }

    public function search(string $query): Collection
    {
        if (trim($query) === '') {
            return $this->all();
        }

        return $this->folderRepository->search($query);
    }

    private function clearCache(): void
    {
        Cache::forget('dashboard.stats');
        Cache::forget('public.dashboard');
    }
}
