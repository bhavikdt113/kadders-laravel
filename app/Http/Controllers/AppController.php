<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\Frontend\ContactSubmitRequest;
use App\Http\Requests\Frontend\SubscribeRequest;
use App\Services\BudgetServices;
use App\Services\ContactDetailsServices;
use App\Services\ServicesServices;
use App\Services\SubscriberServices;
use Exception;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

/**
 * Class AppController
 *
 * @package App\Http\Controllers
 */
class AppController extends Controller
{
    protected ContactDetailsServices $cdetails;
    protected SubscriberServices $subscribe;
    protected ServicesServices $service;
    protected BudgetServices $budget;

    /**
     * Method __construct
     *
     * @param ContactDetailsServices $cdetails
     * @param BudgetServices $budget
     * @param ServicesServices $service
     * @param SubscriberServices $subscribe
     *
     * @return void
     */
    public function __construct(ContactDetailsServices $cdetails, BudgetServices $budget, ServicesServices $service, SubscriberServices $subscribe)
    {
        $this->subscribe = $subscribe;
        $this->cdetails = $cdetails;
        $this->service = $service;
        $this->budget = $budget;
    }

    /**
     * landing
     *
     * @return View
     */
    public function landing(): View
    {
        return view('landing');
    }

    /**
     * Method allServices
     *
     * @return JsonResponse
     */
    public function allServices(): JsonResponse
    {
        $services = $this->service->allServices();
        return response()->json(['data' => $services, 'message' => 'success']);
    }

    /**
     * Method allBudgets
     *
     * @return JsonResponse
     */
    public function allBudgets(): JsonResponse
    {
        $budgets = $this->budget->allBudgets();
        return response()->json(['data' => $budgets, 'message' => 'success']);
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
                return response()->json(['message' => 'success', 'status' => 200]);
            }

            return response()->json(['message' => 'failed', 'status' => 500]);
        } catch (Exception $ex) {
            return response()->json(['message' => $ex->getMessage(), 'status' => 500]);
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
            if ($contactDetails) {
                return response()->json(['message' => 'success', 'status' => 200]);
            }

            return response()->json(['message' => 'failed', 'status' => 500]);
        } catch (Exception $ex) {
            return response()->json(['message' => $ex->getMessage(), 'status' => 500]);
        }
    }
}
