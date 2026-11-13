<?php

use App\Http\Controllers\Admin\PropertyManagerController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\AuthenticationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Authentication routes
Route::post('/register', [AuthenticationController::class, 'register'])
    ->middleware('throttle:5,1');

Route::post('/login', [AuthenticationController::class, 'login'])
    ->middleware('throttle:5,1');

Route::post('/google-login', [
    AuthenticationController::class,
    'googleLogin',
])->middleware('throttle:5,1');

Route::post('/reset-password', [
    AuthenticationController::class,
    'resetPassword',
]);

Route::middleware(['auth:sanctum', 'account.active'])
    ->group(function () {
        Route::get('/user', function (Request $request) {
            return $request->user();
        });
    });

// Admin routes
Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/property-managers', [
            PropertyManagerController::class,
            'index',
        ]);

        Route::patch('/users/{user}/status', [
            UserManagementController::class,
            'updateStatus',
        ]);
    });

// property manager routes
