<?php

use App\Http\Controllers\AppController;
use App\Http\Controllers\Auth\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AppController::class, 'landing'])->name('landing');
Route::get('/services', [AppController::class, 'allServices'])->name('get-all-services');
Route::get('/budgets', [AppController::class, 'allBudgets'])->name('get-all-budgets');

Route::post('/contact-us', [AppController::class, 'contactSubmit'])->name('contact-submit');
Route::post('/subscribe', [AppController::class, 'subscribe'])->name('subscribe');

Route::prefix("/admin")->group(function () {
    Route::get('/login', [SiteController::class, 'login'])->name('login');
    Route::post('/do-login', [SiteController::class, 'doLogin'])->name('do-login');
});
