<?php

use App\Http\Controllers\ApiController;
use Illuminate\Support\Facades\Route;

Route::middleware(['throttle:60,1'])->group(function () {
    Route::get('/services', [ApiController::class, 'allServices'])->name('get-all-services');
    Route::get('/budgets', [ApiController::class, 'allBudgets'])->name('get-all-budgets');

    Route::post('/contact-us', [ApiController::class, 'contactSubmit'])->name('contact-submit');
    Route::post('/subscribe', [ApiController::class, 'subscribe'])->name('subscribe');
    Route::post('/free-quote', [ApiController::class, 'freeQuoteSubmit'])->name('free-quote');
});
