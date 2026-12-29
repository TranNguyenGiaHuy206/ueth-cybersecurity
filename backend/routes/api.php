<?php

use App\Http\Controllers\Api\Admin\AdminAuthController;
use App\Http\Controllers\Api\Admin\AdminContactMessageController;
use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\Admin\AdminLayoutController;
use App\Http\Controllers\Api\Admin\AdminPartnerController;
use App\Http\Controllers\Api\Admin\AdminPocRequestController;
use App\Http\Controllers\Api\Admin\AdminResourceController;
use App\Http\Controllers\Api\Admin\AdminSettingController;
use App\Http\Controllers\Api\Admin\AdminUploadController;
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

    // Content, Partners & Homepage Layout (admin + editor)
    Route::middleware('admin.auth:admin,editor')->group(function () {
        Route::get('/resources', [AdminResourceController::class, 'index']);
        Route::post('/resources', [AdminResourceController::class, 'store']);
        Route::put('/resources/{resource}', [AdminResourceController::class, 'update']);
        Route::delete('/resources/{resource}', [AdminResourceController::class, 'destroy']);

        Route::get('/partners', [AdminPartnerController::class, 'index']);
        Route::post('/partners', [AdminPartnerController::class, 'store']);
        Route::put('/partners/{partner}', [AdminPartnerController::class, 'update']);
        Route::delete('/partners/{partner}', [AdminPartnerController::class, 'destroy']);

        Route::post('/upload-image', [AdminUploadController::class, 'uploadImage']);

        Route::get('/layout', [AdminLayoutController::class, 'index']);
        Route::put('/layout', [AdminLayoutController::class, 'update']);
        Route::post('/layout/reset', [AdminLayoutController::class, 'reset']);
    });

    // System Settings & RBAC Account Management (Super Admin only)
    Route::middleware('admin.auth:admin')->group(function () {
        Route::get('/settings', [AdminSettingController::class, 'index']);
        Route::put('/settings', [AdminSettingController::class, 'update']);

        Route::get('/users', [AdminUserController::class, 'index']);
        Route::post('/users', [AdminUserController::class, 'store']);
        Route::patch('/users/{user}', [AdminUserController::class, 'update']);
        Route::delete('/users/{user}', [AdminUserController::class, 'destroy']);
    });
});
