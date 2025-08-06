<?php

namespace App\Repositories;

use App\Models\Services;
use Illuminate\Support\Collection;

/**
 * Class ServicesRepository
 *
 * @package App\Repositories
 */
class ServicesRepository extends BaseRepository
{
    /**
     * UserRepository constructor.
     *
     * @param Services $model
     */
    public function __construct(Services $model)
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
