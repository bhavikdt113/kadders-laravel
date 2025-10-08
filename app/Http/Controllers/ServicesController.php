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
     * shopify
     *
     * @return View
     */
    public function shopify(): View
    {
        return view('frontend.services.shopify');
    }

    /**
     * wordpress
     *
     * @return View
     */
    public function wordpress(): View
    {
        return view('frontend.services.wordpress');
    }

    /**
     * woocommerce
     *
     * @return View
     */
    public function woocommerce(): View
    {
        return view('frontend.services.woocommerce');
    }

    /**
     * php
     *
     * @return View
     */
    public function php(): View
    {
        return view('frontend.services.php');
    }
}
