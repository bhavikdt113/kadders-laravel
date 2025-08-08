<?php

namespace App\Services;

use App\Repositories\ContactDetailsRepository;

/**
 * Class ContactDetailsServices
 *
 * @package App\Services
 */
class ContactDetailsServices
{
    protected ContactDetailsRepository $cdetails;

    /**
     * Method __construct
     *
     * @param ContactDetailsRepository $cdetails
     *
     * @return void
     */
    public function __construct(ContactDetailsRepository $cdetails)
    {
        $this->cdetails = $cdetails;
    }

    /**
     * Method contactSubmit
     *
     * @param array $contactDetailsData
     *
     * @return bool
     */
    public function contactSubmit(array $contactDetailsData): bool
    {
        $contactData = [
            'first_name' => $contactDetailsData['firstName'],
            'last_name' => $contactDetailsData['lastName'],
            'email' => $contactDetailsData['email'],
            'country_code' => $contactDetailsData['phoneCountry'] ?? 'US',
            'phone' => $contactDetailsData['phone'],
            'service_id' => $contactDetailsData['service'] ?? null,
            'budget_id' => $contactDetailsData['budget'] ?? null,
            'message' => $contactDetailsData['message'] ?? null,
            'is_accepted' => $contactDetailsData['accepted'] ? 1 : 0,
            'document_path' => $contactDetailsData['document_path'] ?? null,
        ];

        $contactDetails = $this->cdetails->create($contactData);
        if ($contactDetails) {
            return true;
        }

        return false;
    }
}
