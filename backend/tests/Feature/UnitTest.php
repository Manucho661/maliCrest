<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\UnitType;
use App\Models\Unit;
class UnitTest extends TestCase
{
    /**
     * A basic feature test example.
     */
    use RefreshDatabase;

    public function test_a_property_manager_can_create_a_unit(): void
    {
        // Create property manager
        $manager = $this->createPropertyManager();

        // Create property belonging to the manager
        $property = $this->createProperty(
            $manager['propertyManager']
        );

        // Create unit type
        $unitType = UnitType::create([
            'name' => 'One Bedroom',
            'slug' => 'one-bedroom',
        ]);

        // Submit request
        $response = $this->withToken($manager['token'])
            ->postJson('/api/units', [
                'property_id' => $property->id,
                'unit_number' => 'A-01',
                'unit_type_id' => $unitType->id,
                'floor_number' => 2,
                'rent_amount' => 15000,
            ]);

        // Assert response
        $response->assertCreated();

        // Assert database
        $this->assertDatabaseHas('units', [
            'property_id' => $property->id,
            'unit_number' => 'A-01',
            'unit_type_id' => $unitType->id,
            'floor_number' => 2,
            'rent_amount' => 15000,
        ]);
    }
}
