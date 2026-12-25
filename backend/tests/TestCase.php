<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use App\Models\User;
use App\Models\Role;
use App\Models\Constituency;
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
        PropertyManager $propertyManager,
        Constituency $constituency
    ): Property {
        return Property::create([
            'property_manager_id' => $propertyManager->id,
            'property_name' => 'WhiteHouse Apartment',
            'constituency_id' => $constituency->id,
            'total_units' => 10,
            'total_floors' => 11,
        ]);
    }
}
