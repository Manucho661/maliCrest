<?php

namespace App\Http\Requests\Properties;
use Illuminate\Validation\Validator;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePropertyRequest extends FormRequest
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
            'property_name' => ['sometimes', 'required', 'string', 'max:255'],
            'constituency_id' => ['sometimes', 'required', 'exists:constituencies,id'],
            'total_units' => ['sometimes', 'required', 'integer'],
            'total_floors' => ['sometimes', 'required', 'integer'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            if (!$this->hasAny([
                'property_name',
                'constituency_id',
                'total_units',
                'total_floors',
            ])) {
                $validator->errors()->add(
                    'property',
                    'At least one property field must be provided.'
                );
            }
        });
    }
}
