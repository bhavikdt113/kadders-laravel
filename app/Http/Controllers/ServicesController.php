<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;

/**
 * Class ServicesController
 *
 * @package App\Http\Controllers
 */
class ServicesController extends Controller
{
    /**
     * landing
     *
     * @return View
     */
    public function shopify(): View
    {
        return view('services.shopify');
    }
}
