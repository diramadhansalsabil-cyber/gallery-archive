<?php

namespace App\Services;

use App\Models\LinkFoto;
use App\Repositories\Contracts\FolderRepositoryInterface;
use App\Repositories\Contracts\LinkFotoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;

class LinkFotoService
{
    public function __construct(
        private readonly LinkFotoRepositoryInterface $linkRepository,
        private readonly FolderRepositoryInterface $folderRepository
    ) {}

    public function paginate(int $perPage = 15, ?int $folderId = null): LengthAwarePaginator
    {
        return $this->linkRepository->paginate($perPage, $folderId);
    }

    public function find(int $id): LinkFoto
    {
        $link = $this->linkRepository->findById($id);

        if (! $link) {
            abort(404, 'Link foto tidak ditemukan.');
        }

        return $link;
    }

    public function findByFolder(int $folderId): Collection
    {
        if (! $this->folderRepository->findById($folderId)) {
            abort(404, 'Folder tidak ditemukan.');
        }

        return $this->linkRepository->findByFolderId($folderId);
    }

    public function create(array $data): LinkFoto
    {
        if (! $this->folderRepository->findById((int) $data['folder_id'])) {
            abort(404, 'Folder tidak ditemukan.');
        }

        $link = $this->linkRepository->create($data);
        $this->clearCache();

        return $link;
    }

    public function update(int $id, array $data): LinkFoto
    {
        $link = $this->find($id);

        if (isset($data['folder_id']) && ! $this->folderRepository->findById((int) $data['folder_id'])) {
            abort(404, 'Folder tidak ditemukan.');
        }

        $updated = $this->linkRepository->update($link, $data);
        $this->clearCache();

        return $updated;
    }

    public function delete(int $id): bool
    {
        $link = $this->find($id);
        $result = $this->linkRepository->delete($link);
        $this->clearCache();

        return $result;
    }

    public function search(string $query): Collection
    {
        return $this->linkRepository->search($query);
    }

    private function clearCache(): void
    {
        Cache::forget('dashboard.stats');
        Cache::forget('public.dashboard');
    }
}
