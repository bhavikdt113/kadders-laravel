<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Auth\LoginRequest;
use App\Services\UserServices;
use Exception;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

/**
 * Class SiteController
 *
 * @package App\Http\Controllers\Auth
 */
class SiteController extends Controller
{
    protected UserServices $user;

    /**
     * Method __construct
     *
     * @param UserServices $user
     *
     * @return void
     */
    public function __construct(UserServices $user)
    {
        $this->user = $user;
    }

    /**
     * Method login
     *
     * @return View
     */
    public function login(): View
    {
        return view('signin');
    }

    /**
     * Method doLogin
     *
     * @param LoginRequest $request
     *
     * @return JsonResponse
     */
    public function doLogin(LoginRequest $request): JsonResponse
    {
        try {
            $loginData = $request->validated();
            $loginUser = $this->user->doLogin($loginData);
            if (!$loginUser) {
                return response()->json(['message' => 'Error Login']);
            }

            return response()->json(['message' => 'Login Success']);
        } catch (Exception $ex) {
            return response()->json(['message' => $ex->getMessage()]);
        }
    }
}
