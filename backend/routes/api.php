<?php

use App\Http\Controllers\Api\Admin\AdminAuthController;
use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\Admin\AdminPartnerController;
use App\Http\Controllers\Api\Admin\AdminPocRequestController;
use App\Http\Controllers\Api\Admin\AdminResourceController;
use App\Http\Controllers\Api\Admin\AdminSettingController;
use App\Http\Controllers\Api\Admin\AdminUploadController;
use App\Http\Controllers\Api\CustomerAuthController;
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

// Customer & Shared Auth API
Route::post('/auth/register', [CustomerAuthController::class, 'register']);
Route::post('/auth/login', [CustomerAuthController::class, 'login']);

Route::middleware('token.auth')->group(function () {
    Route::get('/auth/me', [CustomerAuthController::class, 'me']);
    Route::post('/auth/logout', [CustomerAuthController::class, 'logout']);
    Route::get('/customer/poc-requests', [CustomerAuthController::class, 'myPocRequests']);
});

// Admin Auth
Route::post('/admin/login', [AdminAuthController::class, 'login']);

// Protected Admin API (Admin role only)
Route::prefix('admin')->middleware('admin.auth')->group(function () {
    Route::get('/me', [AdminAuthController::class, 'me']);
    Route::post('/logout', [AdminAuthController::class, 'logout']);
    Route::get('/stats', [AdminDashboardController::class, 'stats']);

    Route::get('/poc-requests', [AdminPocRequestController::class, 'index']);
    Route::patch('/poc-requests/{pocRequest}', [AdminPocRequestController::class, 'update']);
    Route::delete('/poc-requests/{pocRequest}', [AdminPocRequestController::class, 'destroy']);

    Route::get('/resources', [AdminResourceController::class, 'index']);
    Route::post('/resources', [AdminResourceController::class, 'store']);
    Route::put('/resources/{resource}', [AdminResourceController::class, 'update']);
    Route::delete('/resources/{resource}', [AdminResourceController::class, 'destroy']);

    Route::get('/partners', [AdminPartnerController::class, 'index']);
    Route::post('/partners', [AdminPartnerController::class, 'store']);
    Route::put('/partners/{partner}', [AdminPartnerController::class, 'update']);
    Route::delete('/partners/{partner}', [AdminPartnerController::class, 'destroy']);

    Route::get('/settings', [AdminSettingController::class, 'index']);
    Route::put('/settings', [AdminSettingController::class, 'update']);
    Route::post('/upload-image', [AdminUploadController::class, 'uploadImage']);
});
