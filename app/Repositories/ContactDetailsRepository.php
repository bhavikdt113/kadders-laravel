<?php

namespace App\Repositories;

use App\Models\ContactDetails;
use Illuminate\Support\Collection;

/**
 * Class ContactDetailsRepository
 *
 * @package App\Repositories
 */
class ContactDetailsRepository extends BaseRepository
{
    /**
     * UserRepository constructor.
     *
     * @param ContactDetails $model
     */
    public function __construct(ContactDetails $model)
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
