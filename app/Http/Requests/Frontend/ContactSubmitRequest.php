<?php

namespace App\Http\Requests\Frontend;

use App\Rules\ReCaptcha;
use Illuminate\Foundation\Http\FormRequest;

/**
 * Class ContactSubmitRequest
 *
 * @package App\Http\Requests\Frontend
 */
class ContactSubmitRequest extends FormRequest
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
            'firstName' => 'required',
            'email' => 'required|email:rfc,dns',
            'phone' => 'required',
            'accepted' => 'required|in:true',
            'document' => 'file|max:5120',
            'g-recaptcha-response' => ['required', new ReCaptcha]
        ];
    }

    /**
     * Method messages
     *
     * @return array
     */
    public function messages(): array
    {
        return [
            'firstName.required' => "First name is required.",
            'email.required' => "Email address is required.",
            'phone.required' => "Phone number is required.",
            'accepted.required' => "Please accept the privacy policy.",
            'accepted.in' => "You must accept the terms before continuing.",
        ];
    }
}
