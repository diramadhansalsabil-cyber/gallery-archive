<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\File;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class SpaController extends Controller
{
    public function __invoke(): BinaryFileResponse|JsonResponse|Response
    {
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
            'hint' => 'Frontend SPA has not been built into this image.',
            'api' => url('/api'),
        ]);
    }
}
