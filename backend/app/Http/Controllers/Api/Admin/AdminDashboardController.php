<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    public function stats(Request $request): JsonResponse
    {
        $role = $request->user()?->role;
        $canSeeLeads = in_array($role, ['admin', 'support'], true);
        $canSeeContent = in_array($role, ['admin', 'editor'], true);

        $payload = [
            'role' => $role,
        ];

        if ($canSeeLeads) {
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

            $payload['total_poc'] = (int) ($pocAgg->total_poc ?? 0);
            $payload['new_poc'] = (int) ($pocAgg->new_poc ?? 0);
            $payload['contacted_poc'] = (int) ($pocAgg->contacted_poc ?? 0);
            $payload['scheduled_poc'] = (int) ($pocAgg->scheduled_poc ?? 0);
            $payload['by_sector'] = [
                'police' => (int) ($pocAgg->sector_police ?? 0),
                'health' => (int) ($pocAgg->sector_health ?? 0),
                'cyber' => (int) ($pocAgg->sector_cyber ?? 0),
            ];
            $payload['total_contacts'] = ContactMessage::count();
            $payload['new_contacts'] = ContactMessage::where('status', 'new')->count();
            $payload['recent_poc'] = PocRequest::query()->latest()->limit(5)->get();
        }

        if ($canSeeContent) {
            $payload['total_resources'] = ResourceItem::count();
            $payload['total_partners'] = Partner::count();
            $payload['total_use_cases'] = UseCase::count();
        }

        return response()->json($payload);
    }
}
