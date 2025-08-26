<?php

namespace App\Repositories;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

/**
 * Class BaseRepository
 *
 * @package App\Repositories
 */
class BaseRepository
{
    /**
     * @var Model
     */
    protected $model;

    /**
     * BaseRepository constructor.
     *
     * @param Model $model
     */
    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    /**
     * @param array $attributes
     *
     * @return Model
     */
    public function create(array $attributes): Model
    {
        return $this->model->create($attributes);
    }

    /**
     * @param $id
     * @return Model
     */
    public function find($id): ?Model
    {
        return $this->model->find($id);
    }

    /**
     * @param $field
     * @param $value
     *
     * @return Model
     */
    public function findBy($field, $value): ?Model
    {
        return $this->model->where($field, $value)->first();
    }

    /**
     * @return Model
     */
    public function get(): ?Collection
    {
        return $this->model->get();
    }

    /**
     * @param $field
     * @param $order
     * 
     * @return Model
     */
    public function getOrderBy($field, $order): ?Collection
    {
        return $this->model->orderBy($field, $order)->get();
    }
}
