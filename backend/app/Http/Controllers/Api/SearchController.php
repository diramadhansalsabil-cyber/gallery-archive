<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\FolderResource;
use App\Http\Resources\LinkFotoResource;
use App\Services\SearchService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __construct(
        private readonly SearchService $searchService
    ) {}

    public function __invoke(Request $request): JsonResponse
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
