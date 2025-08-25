<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\Frontend\ContactSubmitRequest;
use App\Http\Requests\Frontend\FreeQuoteRequest;
use App\Http\Requests\Frontend\SubscribeRequest;
use App\Jobs\SendContactMailJob;
use App\Jobs\SendSubscribedMailJob;
use App\Services\BudgetServices;
use App\Services\ContactDetailsServices;
use App\Services\QuotesServices;
use App\Services\ServicesServices;
use App\Services\SubscriberServices;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

/**
 * Class ApiController
 *
 * @package App\Http\Controllers
 */
class ApiController extends Controller
{
    protected ContactDetailsServices $cdetails;
    protected SubscriberServices $subscribe;
    protected ServicesServices $service;
    protected BudgetServices $budget;
    protected QuotesServices $quotes;

    /**
     * Method __construct
     *
     * @param ContactDetailsServices $cdetails
     * @param BudgetServices $budget
     * @param ServicesServices $service
     * @param SubscriberServices $subscribe
     * @param QuotesServices $quotes
     *
     * @return void
     */
    public function __construct(ContactDetailsServices $cdetails, BudgetServices $budget, ServicesServices $service, SubscriberServices $subscribe, QuotesServices $quotes)
    {
        $this->subscribe = $subscribe;
        $this->cdetails = $cdetails;
        $this->service = $service;
        $this->budget = $budget;
        $this->quotes = $quotes;
    }

    /**
     * Method allServices
     *
     * @return JsonResponse
     */
    public function allServices(): JsonResponse
    {
        $services = $this->service->allServices();
        /** @disregard */
        return response()->success("success.", 200, $services);
    }

    /**
     * Method allBudgets
     *
     * @return JsonResponse
     */
    public function allBudgets(): JsonResponse
    {
        $budgets = $this->budget->allBudgets();
        /** @disregard */
        return response()->success("success.", 200, $budgets);
    }

    /**
     * Method contactSubmit
     *
     * @param ContactSubmitRequest $request
     *
     * @return JsonResponse
     */
    public function contactSubmit(ContactSubmitRequest $request): JsonResponse
    {
        try {
            $contactData = $request->all();

            if ($request->hasFile('document')) {
                $path = $request->file('document')->store('documents', 'public');
                $contactData['document_path'] = Storage::url($path);
            }

            $contactDetails = $this->cdetails->contactSubmit($contactData);
            if ($contactDetails) {
                dispatch(new SendContactMailJob($contactData));
                /** @disregard */
                return response()->success("Thanks for submitting details.");
            }

            /** @disregard */
            return response()->error("Contact submitting failed, Please try again later.");
        } catch (Exception $ex) {
            /** @disregard */
            return response()->error($ex->getMessage(), 500);
        }
    }

    /**
     * Method subscribe
     *
     * @param SubscribeRequest $request
     *
     * @return JsonResponse
     */
    public function subscribe(SubscribeRequest $request): JsonResponse
    {
        try {
            $contactData = $request->all();
            $contactDetails = $this->subscribe->subscribe($contactData);
            if ($contactDetails == 'ALREADY_SUBSCRIBED') {
                /** @disregard */
                return response()->success("Email already subscribed.");
            }

            if ($contactDetails == 'EMAIL_SUBSCRIBED') {
                dispatch(new SendSubscribedMailJob($contactData['email']));
                /** @disregard */
                return response()->success("Thanks for email subscription.");
            }

            /** @disregard */
            return response()->error("Email subscription failed, Please try again later.");
        } catch (Exception $ex) {
            /** @disregard */
            return response()->error($ex->getMessage(), 500);
        }
    }

    /**
     * Method freeQuoteSubmit
     *
     * @param FreeQuoteRequest $request
     *
     * @return JsonResponse
     */
    public function freeQuoteSubmit(FreeQuoteRequest $request): JsonResponse
    {
        try {
            $quoteData = $request->all();
            $contactDetails = $this->quotes->freeQuoteSubmit($quoteData);

            if ($contactDetails) {
                dispatch(new SendContactMailJob($quoteData));
                /** @disregard */
                return response()->success("Thanks for submitting details.");
            }

            /** @disregard */
            return response()->error("Contact submitting failed, Please try again later.");
        } catch (Exception $ex) {
            /** @disregard */
            return response()->error($ex->getMessage(), 500);
        }
    }
}
