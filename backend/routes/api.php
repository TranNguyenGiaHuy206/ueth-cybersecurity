<?php

use App\Http\Controllers\Api\Admin\AdminActivityLogController;
use App\Http\Controllers\Api\Admin\AdminAuthController;
use App\Http\Controllers\Api\Admin\AdminContactMessageController;
use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\Admin\AdminFaqController;
use App\Http\Controllers\Api\Admin\AdminFooterController;
use App\Http\Controllers\Api\Admin\AdminInfrastructureController;
use App\Http\Controllers\Api\Admin\AdminLayoutController;
use App\Http\Controllers\Api\Admin\AdminPartnerController;
use App\Http\Controllers\Api\Admin\AdminPocRequestController;
use App\Http\Controllers\Api\Admin\AdminResourceController;
use App\Http\Controllers\Api\Admin\AdminRoleController;
use App\Http\Controllers\Api\Admin\AdminSettingController;
use App\Http\Controllers\Api\Admin\AdminTestimonialController;
use App\Http\Controllers\Api\Admin\AdminTrashController;
use App\Http\Controllers\Api\Admin\AdminUploadController;
use App\Http\Controllers\Api\Admin\AdminUseCaseController;
use App\Http\Controllers\Api\Admin\AdminUserController;
use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\LandingDataController;
use App\Http\Controllers\Api\PocRequestController;
use App\Http\Controllers\Api\ResourceController;
use App\Http\Controllers\Api\SearchController;
use Illuminate\Support\Facades\Route;

// Public API
Route::get('/landing', [LandingDataController::class, 'index']);
Route::get('/resources', [ResourceController::class, 'index']);
Route::get('/search', [SearchController::class, 'index']);
Route::post('/poc-requests', [PocRequestController::class, 'store']);
Route::post('/contact-messages', [ContactMessageController::class, 'store']);

// Admin Auth
Route::post('/admin/login', [AdminAuthController::class, 'login']);

// Protected Admin API with Role-Based Access Control (RBAC)
Route::prefix('admin')->middleware('admin.auth')->group(function () {
    Route::get('/me', [AdminAuthController::class, 'me']);
    Route::post('/logout', [AdminAuthController::class, 'logout']);
    Route::get('/stats', [AdminDashboardController::class, 'stats']);

    // Leads & Customer Support (admin + support)
    Route::middleware('admin.auth:admin,support')->group(function () {
        Route::get('/poc-requests', [AdminPocRequestController::class, 'index']);
        Route::patch('/poc-requests/{pocRequest}', [AdminPocRequestController::class, 'update']);
        Route::delete('/poc-requests/{pocRequest}', [AdminPocRequestController::class, 'destroy']);

        Route::get('/contact-messages', [AdminContactMessageController::class, 'index']);
        Route::patch('/contact-messages/{contactMessage}', [AdminContactMessageController::class, 'update']);
        Route::post('/contact-messages/{contactMessage}/reply', [AdminContactMessageController::class, 'reply']);
        Route::delete('/contact-messages/{contactMessage}', [AdminContactMessageController::class, 'destroy']);
    });

    // Content, Partners, FAQ, Footer & Homepage Layout (admin + editor)
    Route::middleware('admin.auth:admin,editor')->group(function () {
        Route::get('/resources', [AdminResourceController::class, 'index']);
        Route::post('/resources', [AdminResourceController::class, 'store']);
        Route::put('/resources/{resource}', [AdminResourceController::class, 'update']);
        Route::delete('/resources/{resource}', [AdminResourceController::class, 'destroy']);

        Route::get('/use-cases', [AdminUseCaseController::class, 'index']);
        Route::post('/use-cases', [AdminUseCaseController::class, 'store']);
        Route::put('/use-cases/{useCase}', [AdminUseCaseController::class, 'update']);
        Route::delete('/use-cases/{useCase}', [AdminUseCaseController::class, 'destroy']);

        Route::get('/partners', [AdminPartnerController::class, 'index']);
        Route::post('/partners', [AdminPartnerController::class, 'store']);
        Route::put('/partners/{partner}', [AdminPartnerController::class, 'update']);
        Route::delete('/partners/{partner}', [AdminPartnerController::class, 'destroy']);

        Route::get('/testimonials', [AdminTestimonialController::class, 'index']);
        Route::post('/testimonials', [AdminTestimonialController::class, 'store']);
        Route::put('/testimonials/{testimonial}', [AdminTestimonialController::class, 'update']);
        Route::delete('/testimonials/{testimonial}', [AdminTestimonialController::class, 'destroy']);

        Route::get('/faqs', [AdminFaqController::class, 'index']);
        Route::post('/faqs', [AdminFaqController::class, 'store']);
        Route::put('/faqs/{faq}', [AdminFaqController::class, 'update']);
        Route::delete('/faqs/{faq}', [AdminFaqController::class, 'destroy']);

        Route::get('/footer', [AdminFooterController::class, 'index']);
        Route::put('/footer', [AdminFooterController::class, 'update']);
        Route::post('/footer/reset', [AdminFooterController::class, 'reset']);

        Route::post('/upload-image', [AdminUploadController::class, 'uploadImage']);

        Route::get('/layout', [AdminLayoutController::class, 'index']);
        Route::put('/layout', [AdminLayoutController::class, 'update']);
        Route::post('/layout/reset', [AdminLayoutController::class, 'reset']);
    });

    // System Settings, RBAC Roles, Audit Logs, Trash & Infrastructure (Super Admin only)
    Route::middleware('admin.auth:admin')->group(function () {
        Route::get('/settings', [AdminSettingController::class, 'index']);
        Route::put('/settings', [AdminSettingController::class, 'update']);

        Route::get('/users', [AdminUserController::class, 'index']);
        Route::post('/users', [AdminUserController::class, 'store']);
        Route::patch('/users/{user}', [AdminUserController::class, 'update']);
        Route::delete('/users/{user}', [AdminUserController::class, 'destroy']);

        Route::get('/roles', [AdminRoleController::class, 'index']);
        Route::post('/roles', [AdminRoleController::class, 'store']);
        Route::put('/roles/{role}', [AdminRoleController::class, 'update']);
        Route::delete('/roles/{role}', [AdminRoleController::class, 'destroy']);

        Route::get('/activity-logs', [AdminActivityLogController::class, 'index']);

        Route::get('/trash', [AdminTrashController::class, 'index']);
        Route::post('/trash/{type}/{id}/restore', [AdminTrashController::class, 'restore']);
        Route::delete('/trash/empty', [AdminTrashController::class, 'empty']);
        Route::delete('/trash/{type}/{id}', [AdminTrashController::class, 'forceDelete']);

        Route::get('/infrastructure', [AdminInfrastructureController::class, 'status']);
        Route::post('/infrastructure/backup', [AdminInfrastructureController::class, 'createBackup']);
        Route::get('/infrastructure/backups/{file}', [AdminInfrastructureController::class, 'downloadBackup']);
        Route::post('/infrastructure/cache-clear', [AdminInfrastructureController::class, 'clearCache']);
    });
});
