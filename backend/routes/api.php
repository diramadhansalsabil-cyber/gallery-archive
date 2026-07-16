<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\FolderController;
use App\Http\Controllers\Api\LinkFotoController;
use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\SearchController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public API Routes (read-only, no auth)
|--------------------------------------------------------------------------
*/
Route::prefix('public')->group(function () {
    Route::get('/dashboard', [PublicController::class, 'dashboard']);
    Route::get('/folders', [PublicController::class, 'folders']);
    Route::get('/folders/{id}', [PublicController::class, 'showFolder'])->whereNumber('id');
    Route::get('/search', [PublicController::class, 'search']);
});

/*
|--------------------------------------------------------------------------
| Auth Routes
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Admin API Routes (Sanctum)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/search', SearchController::class);

    Route::apiResource('folders', FolderController::class);
    Route::get('/folders/{id}/links', [FolderController::class, 'links'])->whereNumber('id');

    Route::apiResource('links', LinkFotoController::class);
});
