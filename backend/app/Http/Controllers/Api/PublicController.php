<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\FolderResource;
use App\Http\Resources\LinkFotoResource;
use App\Services\DashboardService;
use App\Services\FolderService;
use App\Services\SearchService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function __construct(
        private readonly DashboardService $dashboardService,
        private readonly FolderService $folderService,
        private readonly SearchService $searchService
    ) {}

    public function dashboard(): JsonResponse
    {
        $data = $this->dashboardService->getPublicDashboard();

        return response()->json([
            'data' => [
                'total_folders' => $data['total_folders'],
                'total_links' => $data['total_links'],
                'folders' => FolderResource::collection($data['folders']),
            ],
        ]);
    }

    public function folders(): JsonResponse
    {
        $folders = $this->folderService->all();

        return response()->json([
            'data' => FolderResource::collection($folders),
        ]);
    }

    public function showFolder(int $id): JsonResponse
    {
        $folder = $this->folderService->findWithLinks($id);

        return response()->json([
            'data' => new FolderResource($folder),
        ]);
    }

    public function search(Request $request): JsonResponse
    {
        $query = (string) $request->query('q', '');
        $result = $this->searchService->search($query);

        return response()->json([
            'data' => [
                'query' => $query,
                'folders' => FolderResource::collection($result['folders']),
                'links' => LinkFotoResource::collection($result['links']),
            ],
        ]);
    }
}
