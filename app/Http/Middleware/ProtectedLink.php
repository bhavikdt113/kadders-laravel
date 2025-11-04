<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ProtectedLink
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = config('services.our_work.key')[$request->route('clientId')] ?? null;
        if (is_null($token)) {
            return response()->view('errors.404', [], 404);
        }

        if ($request->route('token') !== $token) {
            return response()->view('errors.404', [], 404);
        }

        return $next($request);
    }
}
