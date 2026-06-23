<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateServerRequest extends FormRequest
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
            'name' => 'sometimes|required|string|max:255',
            'ip_address' => 'sometimes|required|string|ip',
            'environment' => 'sometimes|required|string|in:production,sandbox,uat',
            'location' => 'nullable|string|max:255',
            'cpu_class' => 'nullable|string|max:255',
            'memory_category' => 'nullable|string|max:255',
            'storage_category' => 'nullable|string|max:255',
            'is_active' => 'boolean',
        ];
    }
}
