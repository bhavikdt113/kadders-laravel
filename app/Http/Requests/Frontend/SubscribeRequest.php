<?php

namespace App\Http\Requests\Frontend;

use App\Rules\ReCaptcha;
use Illuminate\Foundation\Http\FormRequest;

/**
 * Class SubscribeRequest
 *
 * @package App\Http\Requests\Frontend
 */
class SubscribeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "email" => "email:rfc,dns",
            // 'recaptcha_token' => ['required', new ReCaptcha]
        ];
    }
}
