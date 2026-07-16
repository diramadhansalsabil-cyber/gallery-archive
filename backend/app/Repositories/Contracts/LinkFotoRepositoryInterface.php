<?php

namespace App\Repositories\Contracts;

use App\Models\LinkFoto;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface LinkFotoRepositoryInterface
{
    public function paginate(int $perPage = 15, ?int $folderId = null): LengthAwarePaginator;

    public function findById(int $id): ?LinkFoto;

    public function findByFolderId(int $folderId): Collection;

    public function create(array $data): LinkFoto;

    public function update(LinkFoto $link, array $data): LinkFoto;

    public function delete(LinkFoto $link): bool;

    public function count(): int;

    public function search(string $query): Collection;
}
