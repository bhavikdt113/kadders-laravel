<?php

use App\Http\Controllers\AppController;
use App\Http\Controllers\Auth\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AppController::class, 'landing'])->name('landing');

Route::prefix("/admin")->group(function () {
    Route::get('/login', [SiteController::class, 'login'])->name('login');
    Route::post('/do-login', [SiteController::class, 'doLogin'])->name('do-login');
});
