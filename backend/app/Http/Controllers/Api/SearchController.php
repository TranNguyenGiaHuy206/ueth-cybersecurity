<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ResourceItem;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $q = trim((string) $request->query('q', ''));

        if ($q === '') {
            return response()->json([
                'resources' => [],
                'use_cases' => [],
            ]);
        }

        $like = '%' . $q . '%';

        $resources = ResourceItem::query()
            ->where(function ($builder) use ($like) {
                $builder->where('title_vi', 'like', $like)
                    ->orWhere('title_en', 'like', $like);
            })
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(10)
            ->get();

        $useCases = UseCase::query()
            ->where(function ($builder) use ($like) {
                $builder->where('title_vi', 'like', $like)
                    ->orWhere('description_vi', 'like', $like)
                    ->orWhere('tag', 'like', $like);
            })
            ->orderBy('sort_order')
            ->limit(10)
            ->get();

        return response()->json([
            'resources' => $resources,
            'use_cases' => $useCases,
        ]);
    }
}
