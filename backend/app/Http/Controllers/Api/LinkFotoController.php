<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Link\StoreLinkRequest;
use App\Http\Requests\Link\UpdateLinkRequest;
use App\Http\Resources\LinkFotoResource;
use App\Services\LinkFotoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class LinkFotoController extends Controller
{
    public function __construct(
        private readonly LinkFotoService $linkFotoService
    ) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min((int) $request->query('per_page', 50), 100);
        $folderId = $request->query('folder_id') !== null
            ? (int) $request->query('folder_id')
            : null;

        return LinkFotoResource::collection(
            $this->linkFotoService->paginate($perPage, $folderId)
        );
    }

    public function store(StoreLinkRequest $request): JsonResponse
    {
        $link = $this->linkFotoService->create($request->validated());

        return response()->json([
            'message' => 'Link Google Drive berhasil ditambahkan.',
            'data' => new LinkFotoResource($link),
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $link = $this->linkFotoService->find($id);

        return response()->json([
            'data' => new LinkFotoResource($link),
        ]);
    }

    public function update(UpdateLinkRequest $request, int $id): JsonResponse
    {
        $link = $this->linkFotoService->update($id, $request->validated());

        return response()->json([
            'message' => 'Link Google Drive berhasil diperbarui.',
            'data' => new LinkFotoResource($link),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->linkFotoService->delete($id);

        return response()->json([
            'message' => 'Link Google Drive berhasil dihapus.',
        ]);
    }
}
