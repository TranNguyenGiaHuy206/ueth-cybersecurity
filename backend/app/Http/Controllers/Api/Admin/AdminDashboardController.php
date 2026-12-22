<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;

class AdminDashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        $pocAgg = PocRequest::query()
            ->selectRaw("
                COUNT(*) as total_poc,
                SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_poc,
                SUM(CASE WHEN status = 'contacted' THEN 1 ELSE 0 END) as contacted_poc,
                SUM(CASE WHEN status = 'poc_scheduled' THEN 1 ELSE 0 END) as scheduled_poc,
                SUM(CASE WHEN sector = 'police' THEN 1 ELSE 0 END) as sector_police,
                SUM(CASE WHEN sector = 'health' THEN 1 ELSE 0 END) as sector_health,
                SUM(CASE WHEN sector = 'cyber' THEN 1 ELSE 0 END) as sector_cyber
            ")
            ->first();

        return response()->json([
            'total_poc' => (int) ($pocAgg->total_poc ?? 0),
            'new_poc' => (int) ($pocAgg->new_poc ?? 0),
            'contacted_poc' => (int) ($pocAgg->contacted_poc ?? 0),
            'scheduled_poc' => (int) ($pocAgg->scheduled_poc ?? 0),
            'by_sector' => [
                'police' => (int) ($pocAgg->sector_police ?? 0),
                'health' => (int) ($pocAgg->sector_health ?? 0),
                'cyber' => (int) ($pocAgg->sector_cyber ?? 0),
            ],
            'total_resources' => ResourceItem::count(),
            'total_partners' => Partner::count(),
            'total_use_cases' => UseCase::count(),
            'total_contacts' => ContactMessage::count(),
            'new_contacts' => ContactMessage::where('status', 'new')->count(),
            'recent_poc' => PocRequest::query()->latest()->limit(5)->get(),
        ]);
    }
}
