<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Admin\AdminFooterController;
use App\Http\Controllers\Api\Admin\AdminLayoutController;
use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Partner;
use App\Models\ResourceItem;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\UseCase;
use Illuminate\Http\JsonResponse;

class LandingDataController extends Controller
{
    public function index(): JsonResponse
    {
        $settings = SiteSetting::query()->pluck('value', 'key');

        $partners = Partner::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $featuredResources = ResourceItem::query()
            ->where('is_featured', true)
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(3)
            ->get();

        $testimonials = Testimonial::query()
            ->where('consent_approved', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $useCases = UseCase::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        $posts = ResourceItem::query()
            ->where('is_featured', false)
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(4)
            ->get();

        $faqs = Faq::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json([
            'settings' => $settings,
            'partners' => $partners,
            'featured_resources' => $featuredResources,
            'testimonials' => $testimonials,
            'use_cases' => $useCases,
            'posts' => $posts,
            'faqs' => $faqs,
            'footer' => AdminFooterController::getResolvedFooter(),
            'layout' => AdminLayoutController::getResolvedLayout(),
        ]);
    }
}
