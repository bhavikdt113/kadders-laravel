<?php

namespace App\Services;

use App\Repositories\UserRepository;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

/**
 * Class UserServices
 *
 * @package App\Services
 */
class UserServices
{
    protected UserRepository $user;

    public function __construct(UserRepository $user)
    {
        $this->user = $user;
    }

    /**
     * Method doLogin
     *
     * @param array $loginData
     *
     * @return bool
     */
    public function doLogin(array $loginData): bool
    {
        $password = Hash::make($loginData['password']);
        if (Auth::attempt(['email' => $loginData['email'], 'password' => $password])) {
            return true;
        }

        return false;
    }
}
