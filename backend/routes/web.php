<?php

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Health / API are handled separately. Non-API routes serve the React SPA
| when the frontend has been built into public/spa.html (unified deploy).
|--------------------------------------------------------------------------
*/

Route::get('/{any?}', function () {
    $spa = public_path('spa.html');

    if (File::exists($spa)) {
        return response()->file($spa, [
            'Content-Type' => 'text/html; charset=UTF-8',
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
        ]);
    }

    return response()->json([
        'app' => config('app.name'),
        'message' => 'Gallery Archive API is running.',
        'hint' => 'Build the frontend with "npm run build:app" or open the Vite dev server.',
        'api' => url('/api'),
        'docs' => [
            'health' => url('/up'),
            'public_dashboard' => url('/api/public/dashboard'),
        ],
    ]);
})->where('any', '^(?!api|up).*$');
