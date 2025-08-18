<?php

namespace App\Providers;

use Illuminate\Support\Facades\Response;
use Illuminate\Support\ServiceProvider;

/**
 * Class ApiResponseServiceProvider
 *
 * @package App\Providers
 */
class ApiResponseServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        Response::macro('success', function ($message = 'Success', $status = 200, $data = null) {
            return Response::json([
                'success' => true,
                'message' => $message,
                'data' => $data,
                'status' => $status,
            ], $status);
        });

        Response::macro('error', function ($message = 'Error', $status = 400, $errors = null) {
            return Response::json([
                'success' => false,
                'message' => $message,
                'errors' => $errors,
                'status' => $status,
            ], $status);
        });
    }
}
