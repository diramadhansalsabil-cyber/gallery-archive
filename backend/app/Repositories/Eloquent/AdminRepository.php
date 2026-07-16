<?php

namespace App\Repositories\Eloquent;

use App\Models\Admin;
use App\Repositories\Contracts\AdminRepositoryInterface;

class AdminRepository implements AdminRepositoryInterface
{
    public function findByUsername(string $username): ?Admin
    {
        return Admin::query()->where('username', $username)->first();
    }
}
