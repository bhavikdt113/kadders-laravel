<?php

namespace App\Services;

use App\Repositories\QuotesRepository;

/**
 * Class QuotesServices
 *
 * @package App\Services
 */
class QuotesServices
{
    protected QuotesRepository $quotes;

    /**
     * Method __construct
     *
     * @param QuotesRepository $quotes
     *
     * @return void
     */
    public function __construct(QuotesRepository $quotes)
    {
        $this->quotes = $quotes;
    }

    /**
     * Method contactSubmit
     *
     * @param array $contactDetailsData
     *
     * @return bool
     */
    public function freeQuoteSubmit(array $quoteData): bool
    {
        $contactData = [
            'first_name' => $quoteData['firstName'],
            'last_name' => $quoteData['lastName'],
            'email' => $quoteData['email'],
            'country_code' => $quoteData['phoneCountry'] ?? 'US',
            'phone' => $quoteData['phone'],
            'message' => $quoteData['message'] ?? null,
            'website_url' => $quoteData['websiteUrl'] ?? null,
            'quote_for' => $quoteData['quoteFor'] ?? null,
        ];

        $contactDetails = $this->quotes->create($contactData);
        if ($contactDetails) {
            return true;
        }

        return false;
    }
}
