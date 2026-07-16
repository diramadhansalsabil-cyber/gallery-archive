<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Folder\StoreFolderRequest;
use App\Http\Requests\Folder\UpdateFolderRequest;
use App\Http\Resources\FolderResource;
use App\Http\Resources\LinkFotoResource;
use App\Services\FolderService;
use App\Services\LinkFotoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class FolderController extends Controller
{
    public function __construct(
        private readonly FolderService $folderService,
        private readonly LinkFotoService $linkFotoService
    ) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min((int) $request->query('per_page', 50), 100);

        return FolderResource::collection($this->folderService->paginate($perPage));
    }

    public function store(StoreFolderRequest $request): JsonResponse
    {
        $folder = $this->folderService->create($request->validated());

        return response()->json([
            'message' => 'Folder berhasil dibuat.',
            'data' => new FolderResource($folder),
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $folder = $this->folderService->findWithLinks($id);

        return response()->json([
            'data' => new FolderResource($folder),
        ]);
    }

    public function update(UpdateFolderRequest $request, int $id): JsonResponse
    {
        $folder = $this->folderService->update($id, $request->validated());

        return response()->json([
            'message' => 'Folder berhasil diperbarui.',
            'data' => new FolderResource($folder),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->folderService->delete($id);

        return response()->json([
            'message' => 'Folder berhasil dihapus.',
        ]);
    }

    public function links(int $id): JsonResponse
    {
        $links = $this->linkFotoService->findByFolder($id);

        return response()->json([
            'data' => LinkFotoResource::collection($links),
        ]);
    }
}
