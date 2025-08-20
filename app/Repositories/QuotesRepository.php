<?php

namespace App\Repositories;

use App\Models\Quotes;
use Illuminate\Support\Collection;

/**
 * Class QuotesRepository
 *
 * @package App\Repositories
 */
class QuotesRepository extends BaseRepository
{
    /**
     * UserRepository constructor.
     *
     * @param Quotes $model
     */
    public function __construct(Quotes $model)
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
