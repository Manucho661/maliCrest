<?php

use App\Http\Controllers\Admin\PropertyManagerController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\AuthenticationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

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

Route::middleware(['auth:sanctum'])
    ->group(function () {
        Route::post('/logout', [
            AuthenticationController::class,
            'logout',
        ]);
    });

Route::middleware(['auth:sanctum', 'account.active'])
    ->group(function () {
        Route::get('/user', function (Request $request) {
            $user = $request->user()->load('roles');

            return response()->json([
                'id' => $user->id,
                'first_name' => $user->first_name,
                'surname' => $user->surname,
                'email' => $user->email,
                'role' => $user->roles->first()?->name,
            ]);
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

Route::middleware(['auth:sanctum'])
    ->group(function () {
        Route::get('/logout', [
            AuthenticationController::class,
            'index',
        ]);
    });
