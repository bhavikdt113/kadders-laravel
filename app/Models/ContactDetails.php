<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;

/**
 * Class ContactDetails
 *
 * @package App\Models
 */
class ContactDetails extends Model
{
    use HasFactory;
    use Notifiable;
    use SoftDeletes;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'country_code',
        'phone',
        'service_id',
        'budget_id',
        'message',
        'is_accepted',
        'document_path',
    ];

    /**
     * Method service
     *
     * @return HasOne
     */
    public function service(): HasOne
    {
        return $this->hasOne(Services::class);
    }

    /**
     * Method budge
     *
     * @return HasOne
     */
    public function budget(): HasOne
    {
        return $this->hasOne(Budgets::class);
    }
}
