<?php

namespace App\Providers;

use App\Repositories\Contracts\AdminRepositoryInterface;
use App\Repositories\Contracts\FolderRepositoryInterface;
use App\Repositories\Contracts\LinkFotoRepositoryInterface;
use App\Repositories\Eloquent\AdminRepository;
use App\Repositories\Eloquent\FolderRepository;
use App\Repositories\Eloquent\LinkFotoRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(AdminRepositoryInterface::class, AdminRepository::class);
        $this->app->bind(FolderRepositoryInterface::class, FolderRepository::class);
        $this->app->bind(LinkFotoRepositoryInterface::class, LinkFotoRepository::class);
    }

    public function boot(): void
    {
        //
    }
}
