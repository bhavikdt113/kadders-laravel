<?php

namespace App\Services;

use App\Repositories\SubscribersRepository;

/**
 * Class SubscriberServices
 *
 * @package App\Services
 */
class SubscriberServices
{
    protected SubscribersRepository $subscribe;

    public function __construct(SubscribersRepository $subscribe)
    {
        $this->subscribe = $subscribe;
    }
}
