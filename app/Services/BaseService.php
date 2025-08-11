<?php

namespace App\Services;

class BaseService
{
    /**
     * Method ipAddress
     *
     * @return string
     */
    public static function ipAddress(): string
    {
        return '10.10.10.10';
    }

    /**
     * Method userAgents
     *
     * @return string
     */
    public static function userAgents(): string
    {
        return 'user agent';
    }
}
