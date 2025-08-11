<?php

namespace App\Services;

use App\Repositories\SubscribersRepository;

/**
 * Class SubscriberServices
 *
 * @package App\Services
 */
class SubscriberServices extends BaseService
{
    protected SubscribersRepository $subscribe;

    /**
     * Method __construct
     *
     * @param SubscribersRepository $subscribe
     *
     * @return void
     */
    public function __construct(SubscribersRepository $subscribe)
    {
        $this->subscribe = $subscribe;
    }

    /**
     * Method subscribe
     *
     * @param array $subscribeData
     *
     * @return bool
     */
    public function subscribe(array $subscribeData): bool
    {
        $submitData = [
            'email_address' => $subscribeData['email'],
            'ip_address' => self::ipAddress(),
            'is_subscribed' => true,
            'user_agent' => self::userAgents(),
        ];

        $subscribe = $this->subscribe->create($submitData);
        if ($subscribe) {
            return true;
        }

        return false;
    }
}
