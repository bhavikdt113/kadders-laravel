<?php

namespace App\Services;

use App\Repositories\ServicesRepository;

/**
 * Class ServicesServices
 *
 * @package App\Services
 */
class ServicesServices
{
    protected ServicesRepository $service;

    /**
     * Method __construct
     *
     * @param ServicesRepository $service
     *
     * @return void
     */
    public function __construct(ServicesRepository $service)
    {
        $this->service = $service;
    }

    /**
     * Method allServices
     *
     * @return array
     */
    public function allServices(): array
    {
        return $this->service->getOrderBy('listing_order', 'ASC')->toArray();
    }
}
