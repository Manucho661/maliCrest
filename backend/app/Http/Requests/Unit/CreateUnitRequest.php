<?php

namespace App\Http\Requests\Unit;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CreateUnitRequest extends FormRequest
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
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'property_id' => ['required', 'integer', 'exists:properties,id'],
            'unit_number' => ['required', 'string', 'max:50'],
            'unit_type_id' => ['required', 'integer', 'exists:unit_types,id'],
            'floor_number' => ['nullable', 'integer'],
            'rent_amount' => ['required', 'numeric', 'min:0'],
        ];
    }
}
