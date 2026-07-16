<?php

namespace App\Services;

use App\Repositories\Contracts\FolderRepositoryInterface;
use App\Repositories\Contracts\LinkFotoRepositoryInterface;
use Illuminate\Support\Facades\Cache;

class DashboardService
{
    public function __construct(
        private readonly FolderRepositoryInterface $folderRepository,
        private readonly LinkFotoRepositoryInterface $linkRepository
    ) {}

    /**
     * @return array{total_folders: int, total_links: int}
     */
    public function getAdminStats(): array
    {
        return Cache::remember('dashboard.stats', 60, function () {
            return [
                'total_folders' => $this->folderRepository->count(),
                'total_links' => $this->linkRepository->count(),
            ];
        });
    }

    /**
     * @return array{total_folders: int, total_links: int, folders: \Illuminate\Database\Eloquent\Collection}
     */
    public function getPublicDashboard(): array
    {
        return Cache::remember('public.dashboard', 60, function () {
            return [
                'total_folders' => $this->folderRepository->count(),
                'total_links' => $this->linkRepository->count(),
                'folders' => $this->folderRepository->allWithLinksCount(),
            ];
        });
    }
}
