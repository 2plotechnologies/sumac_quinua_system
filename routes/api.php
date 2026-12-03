<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

// Ruta pública.
Route::post('/login', [AuthController::class, 'login']);

// Rutas protegidas (requieren Header: Authorization: Bearer <token>).
Route::middleware('auth:sanctum')->group(function () {
    //Solo los administradores podrán crear usuarios nuevos.
    Route::post('/register', [AuthController::class, 'register'])->middleware('role:Admin');
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
