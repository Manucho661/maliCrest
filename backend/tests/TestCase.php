<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use App\Models\User;
use App\Models\Role;
use App\Models\Constituency;
use App\Models\County;
use App\Models\PropertyManager;
use App\Models\Property;
use Database\Seeders\RoleSeeder;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RoleSeeder::class);
    }

    protected function createUserWithRole(string $role): User
    {
        $user = User::factory()->create();

        $role = Role::where('name', $role)->firstOrFail();

        $user->roles()->attach($role->id);

        return $user;
    }

    protected function createCounty(array $attributes = []): County
    {
        return County::create(array_merge([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ], $attributes));
    }

    protected function createConstituency(array $attributes = []): Constituency
    {
        $county = $this->createCounty();

        return Constituency::create(array_merge([
            'constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ], $attributes));
    }

    protected function createPropertyManager()
    {
        $user = $this->createUserWithRole('property_manager');

        $propertyManager = PropertyManager::create([
            'user_id' => $user->id,
        ]);

        return [
            'user' => $user,
            'propertyManager' => $propertyManager,
            'token' => $user->createToken('property-manager-token')
                ->plainTextToken,
        ];
    }

    protected function createProperty(
        PropertyManager $manager,
        array $attributes = []
    ): Property {
        $constituency = $this->createConstituency();

        return Property::create(array_merge([
            'property_name' => 'WhiteHouse Apartment',
            'property_manager_id' => $manager->id,
            'constituency_id' => $constituency->id,
            'total_units' => 10,
            'total_floors' => 11,
        ], $attributes));
    }
}
