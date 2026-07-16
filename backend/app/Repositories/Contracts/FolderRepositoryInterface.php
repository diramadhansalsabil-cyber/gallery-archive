<?php

namespace App\Repositories\Contracts;

use App\Models\Folder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface FolderRepositoryInterface
{
    public function paginate(int $perPage = 15): LengthAwarePaginator;

    public function allWithLinksCount(): Collection;

    public function findById(int $id): ?Folder;

    public function findByIdWithLinks(int $id): ?Folder;

    public function create(array $data): Folder;

    public function update(Folder $folder, array $data): Folder;

    public function delete(Folder $folder): bool;

    public function count(): int;

    public function search(string $query): Collection;
}
