<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use App\Models\PropertyManager;
use Database\Seeders\RoleSeeder;
use App\Models\County;
use App\Models\Constituency;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class PropertyTest extends TestCase
{
    use RefreshDatabase;
    /**
     * A basic feature test example.
     */
    public function test_example(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RoleSeeder::class);
    }

    private function createUserWithRole(string $role): User
    {
        $user = User::factory()->create();

        $role = Role::where('name', $role)->firstOrFail();

        $user->roles()->attach($role->id);

        return $user;
    }

    public function test_a_property_manager_can_create_a_property(): void
    {
        $user = $this->createUserWithRole('property_manager');

        $propertyManager = PropertyManager::create([
            'user_id' => $user->id
        ]);

        $token = $user->createToken('property-manager-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);

        $constituency = Constituency::create([
            'constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);

        $response = $this->withToken($token)
            ->postJson('/api/properties', [
                'property_name' => 'WhiteHouse Apartment',
                // 'property_manager_id' => $propertyManager->id,
                'constituency_id' => $constituency->id,
                'total_units' => '10',
                'total_floors' => '11'
            ]);

        $response->assertCreated();

        $this->assertDatabaseHas('properties', [
            'property_name' => 'WhiteHouse Apartment',
            // 'property_manager_id' => $propertyManager->id,
            'constituency_id' => $constituency->id,
            'total_units' => '10',
            'total_floors' => '11'
        ]);
    }

    public function test_a_property_manager_can_update_a_property(): void
    {
        $user = $this->createUserWithRole('property_manager');

        $propertyManager = PropertyManager::create([
            'user_id' => $user->id
        ]);

        $token = $user->createToken('property-manager-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);

        $constituency = Constituency::create([
            'constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);

        $property = $propertyManager->properties()->create([
            'property_name' => 'WhiteHouse Apartment',
            'constituency_id' => $constituency->id,
            'total_units' => 10,
            'total_floors' => 11,
        ]);

        $response = $this->withToken($token)
            ->putJson("/api/properties/{$property->id}", [
                'property_name' => 'GreenHouse Apartment',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('properties', [
            'id' => $property->id,
            'property_name' => 'GreenHouse Apartment',
        ]);
    }

    public function test_a_property_manager_can_delete_a_property(): void
    {
        $user = $this->createUserWithRole('property_manager');

        $propertyManager = PropertyManager::create([
            'user_id' => $user->id
        ]);

        $token = $user->createToken('property-manager-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);

        $constituency = Constituency::create([
            'constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);

        $property = $propertyManager->properties()->create([
            'property_name' => 'WhiteHouse Apartment',
            'constituency_id' => $constituency->id,
            'total_units' => 10,
            'total_floors' => 11,
        ]);

        $response = $this->withToken($token)
            ->deleteJson("/api/properties/{$property->id}");

        $response->assertNoContent();

        $this->assertDatabaseMissing('properties', [
            'id' => $property->id,
        ]);
    }
}
