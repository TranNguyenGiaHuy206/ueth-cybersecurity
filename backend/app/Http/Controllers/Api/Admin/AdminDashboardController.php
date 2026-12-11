<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;

class AdminDashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'total_poc' => PocRequest::count(),
            'new_poc' => PocRequest::where('status', 'new')->count(),
            'contacted_poc' => PocRequest::where('status', 'contacted')->count(),
            'scheduled_poc' => PocRequest::where('status', 'poc_scheduled')->count(),
            'by_sector' => [
                'police' => PocRequest::where('sector', 'police')->count(),
                'health' => PocRequest::where('sector', 'health')->count(),
                'cyber' => PocRequest::where('sector', 'cyber')->count(),
            ],
            'total_resources' => ResourceItem::count(),
            'total_partners' => Partner::count(),
            'total_use_cases' => UseCase::count(),
            'recent_poc' => PocRequest::query()->latest()->limit(5)->get(),
        ]);
    }
}
