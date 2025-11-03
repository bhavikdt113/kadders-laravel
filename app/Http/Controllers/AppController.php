<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;

/**
 * Class AppController
 *
 * @package App\Http\Controllers
 */
class AppController extends Controller
{
    /**
     * landing
     *
     * @return View
     */
    public function landing(): View
    {
        return view('landing');
    }

    /**
     * technologies
     *
     * @return View
     */
    public function technologies(): View
    {
        return view('frontend.technologies');
    }

    /**
     * privacyPolicy
     *
     * @return View
     */
    public function privacyPolicy(): View
    {
        return view('frontend.privacy_policy');
    }

    /**
     * terms
     *
     * @return View
     */
    public function terms(): View
    {
        return view('frontend.terms');
    }

    /**
     * terms
     *
     * @return View
     */
    public function pricing(): View
    {
        return view('frontend.engagement-models');
    }

    /**
     * contactUs
     *
     * @return View
     */
    public function contactUs(): View
    {
        return view('frontend.contact_us');
    }

    /**
     * aboutUs
     *
     * @return View
     */
    public function aboutUs(): View
    {
        return view('frontend.about_us');
    }

    /**
     * Our Work
     *
     * @return View
     */
    public function ourWork(): View
    {
        return view('frontend.our-work');
    }
}
