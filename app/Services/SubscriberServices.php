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
     * @return string
     */
    public function subscribe(array $subscribeData): string
    {
        $email = $subscribeData['email'];
        $checkEmail = $this->subscribe->findBy('email_address', $email);
        if (!empty($checkEmail)) {
            return 'ALREADY_SUBSCRIBED';
        }

        $submitData = [
            'email_address' => $subscribeData['email'],
            'ip_address' => self::ipAddress(),
            'is_subscribed' => true,
            'user_agent' => self::userAgents(),
        ];

        $subscribe = $this->subscribe->create($submitData);
        if ($subscribe) {
            return 'EMAIL_SUBSCRIBED';
        }

        return 'FAILED';
    }
}
