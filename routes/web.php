<?php

use App\Http\Controllers\AppController;
use App\Http\Controllers\Auth\SiteController;
use App\Http\Controllers\ServicesController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    /** @disregard */
    return response()->success("success");
});

Route::get('/', [AppController::class, 'landing'])->name('landing')->scopeBindings();
Route::get('/privacy-policy', [AppController::class, 'privacyPolicy'])->name('services-privacy-policy');
Route::get('/terms', [AppController::class, 'terms'])->name('services-terms');
Route::get('/technologies', [AppController::class, 'technologies'])->name('technologies');
Route::get('/pricing', [AppController::class, 'pricing'])->name('pricing');
Route::get('/contact-us', [AppController::class, 'contactUs'])->name('contact-us');
Route::get('/about-us', [AppController::class, 'aboutUs'])->name('about-us');

Route::middleware('protected-link')->group(function () {
    Route::get('/our-work/{clientId?}/{token?}', [AppController::class, 'ourWork'])->name('our-work');
});

Route::prefix("/services")->group(function () {
    Route::get('/shopify', [ServicesController::class, 'shopify'])->name('services-shopify');
    Route::get('/wordpress', [ServicesController::class, 'wordpress'])->name('services-wordpress');
    Route::get('/woocommerce', [ServicesController::class, 'woocommerce'])->name('services-woocommerce');
    Route::get('/php', [ServicesController::class, 'php'])->name('services-php');
});

Route::prefix("/admin")->group(function () {
    Route::get('/login', [SiteController::class, 'login'])->name('login');
    Route::post('/do-login', [SiteController::class, 'doLogin'])->name('do-login');
});
