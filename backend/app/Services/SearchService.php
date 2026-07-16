<?php

namespace App\Services;

use App\Repositories\Contracts\FolderRepositoryInterface;
use App\Repositories\Contracts\LinkFotoRepositoryInterface;

class SearchService
{
    public function __construct(
        private readonly FolderRepositoryInterface $folderRepository,
        private readonly LinkFotoRepositoryInterface $linkRepository
    ) {}

    /**
     * @return array{folders: \Illuminate\Database\Eloquent\Collection, links: \Illuminate\Database\Eloquent\Collection}
     */
    public function search(string $query): array
    {
        $query = trim($query);

        if ($query === '') {
            return [
                'folders' => $this->folderRepository->allWithLinksCount(),
                'links' => collect(),
            ];
        }

        return [
            'folders' => $this->folderRepository->search($query),
            'links' => $this->linkRepository->search($query),
        ];
    }
}
