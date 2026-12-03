<?php

use Illuminate\Support\Facades\Route;

// Todas las rutas web del frontend son gestionadas por React (TanStack Router).
// Las rutas /api/* y /up quedan reservadas exclusivamente para el backend de Laravel.
Route::view('/{any?}', 'app')
    ->where('any', '^(?!api(?:/|$)|up(?:/|$)).*$')
    ->name('spa');
