<?php

namespace App\Repositories;

use App\Models\Budgets;
use Illuminate\Support\Collection;

/**
 * Class BudgetRepository
 *
 * @package App\Repositories
 */
class BudgetRepository extends BaseRepository
{
    /**
     * UserRepository constructor.
     *
     * @param Budgets $model
     */
    public function __construct(Budgets $model)
    {
        parent::__construct($model);
    }

    /**
     * @return Collection
     */
    public function all(): Collection
    {
        return $this->model->all();
    }
}
