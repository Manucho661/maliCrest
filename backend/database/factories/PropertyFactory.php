<?php

namespace Database\Factories;

use App\Models\Property;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\PropertyManager;
use App\Models\Constituency;
/**
 * @extends Factory<Property>
 */
class PropertyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'property_name' => fake()->streetName() . 'Apartments',
            'property_manager_id' => PropertyManager::inRandomOrder()->value('id'),
            'Constituency_id' => Constituency::inRandomOrder()->value('id'),
            'total_units' => fake()->numberBetween(10, 40),
            'total_floors' => fake()->numberBetween(1, 10),
        ];
    }
}
