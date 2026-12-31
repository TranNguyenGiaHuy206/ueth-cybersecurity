<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AdminTokenAuth;
use App\Models\ActivityLog;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\Testimonial;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function stats(Request $request): JsonResponse
    {
        $role = (string) ($request->user()?->role ?? '');
        $tabs = AdminTokenAuth::allowedTabKeys($role);
        $canSeeLeads = in_array('poc', $tabs, true) || in_array('contacts', $tabs, true);
        $canSeeContent = in_array('resources', $tabs, true) || in_array('partners', $tabs, true);

        $days = (int) $request->query('days', 14);
        if (! in_array($days, [7, 14, 30], true)) {
            $days = 14;
        }

        $payload = [
            'role' => $role,
            'days' => $days,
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
                    SUM(CASE WHEN sector = 'cyber' THEN 1 ELSE 0 END) as sector_cyber,
                    SUM(CASE WHEN sector = 'enterprise' THEN 1 ELSE 0 END) as sector_enterprise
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
                'enterprise' => (int) ($pocAgg->sector_enterprise ?? 0),
            ];
            $payload['total_contacts'] = ContactMessage::count();
            $payload['new_contacts'] = ContactMessage::where('status', 'new')->count();
            $payload['recent_poc'] = PocRequest::query()->latest()->limit(5)->get();

            // Build daily trend series for last N days
            $startDate = Carbon::today()->subDays($days - 1);
            $pocByDay = PocRequest::query()
                ->select(DB::raw('DATE(created_at) as d'), DB::raw('COUNT(*) as c'))
                ->where('created_at', '>=', $startDate)
                ->groupBy('d')
                ->pluck('c', 'd');

            $contactByDay = ContactMessage::query()
                ->select(DB::raw('DATE(created_at) as d'), DB::raw('COUNT(*) as c'))
                ->where('created_at', '>=', $startDate)
                ->groupBy('d')
                ->pluck('c', 'd');

            $trend = [];
            for ($i = 0; $i < $days; $i++) {
                $day = $startDate->copy()->addDays($i);
                $iso = $day->format('Y-m-d');
                $trend[] = [
                    'date' => $iso,
                    'label' => $day->format('d/m'),
                    'poc' => (int) ($pocByDay[$iso] ?? 0),
                    'contacts' => (int) ($contactByDay[$iso] ?? 0),
                ];
            }
            $payload['daily_trend'] = $trend;
        }

        if ($canSeeContent) {
            $payload['total_resources'] = ResourceItem::count();
            $payload['total_partners'] = Partner::count();
            $payload['total_testimonials'] = Testimonial::count();
            $payload['total_use_cases'] = UseCase::count();
            $payload['total_faqs'] = Faq::count();
        }

        if ($role === 'admin') {
            $payload['total_logs'] = ActivityLog::count();
            $payload['trash_count'] =
                ResourceItem::onlyTrashed()->count()
                + UseCase::onlyTrashed()->count()
                + PocRequest::onlyTrashed()->count()
                + ContactMessage::onlyTrashed()->count()
                + Partner::onlyTrashed()->count()
                + Testimonial::onlyTrashed()->count()
                + Faq::onlyTrashed()->count();
        }

        return response()->json($payload);
    }
}
