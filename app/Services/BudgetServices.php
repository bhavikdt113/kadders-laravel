<?php

namespace App\Services;

use App\Repositories\BudgetRepository;

/**
 * Class BudgetServices
 *
 * @package App\Services
 */
class BudgetServices
{
    protected BudgetRepository $budget;

    /**
     * Method __construct
     *
     * @param BudgetRepository $budget
     *
     * @return void
     */
    public function __construct(BudgetRepository $budget)
    {
        $this->budget = $budget;
    }

    /**
     * Method allBudgets
     *
     * @return array
     */
    public function allBudgets(): array
    {
        return $this->budget->get()->toArray();
    }
}
