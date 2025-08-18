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
}
