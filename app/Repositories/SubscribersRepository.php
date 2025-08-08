<?php

namespace App\Repositories;

use App\Models\Subscribers;
use Illuminate\Support\Collection;

/**
 * Class SubscribersRepository
 *
 * @package App\Repositories
 */
class SubscribersRepository extends BaseRepository
{
    /**
     * SubscribersRepository constructor.
     *
     * @param Subscribers $model
     */
    public function __construct(Subscribers $model)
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
