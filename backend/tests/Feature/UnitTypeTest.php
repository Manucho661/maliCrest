<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use Database\Seeders\UnitTypeSeeder;

class UnitTypeTest extends TestCase
{
        use RefreshDatabase;

    /**
     * A basic feature test example.
     */
    public function test_admin_can_create_unit_type()
    {
        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)->postJson('/api/unit-types', [
            'name' => 'One Bedroom',
        ]);

        $response->assertCreated();

        $this->assertDatabaseHas('unit_types', [
            'name' => 'One Bedroom',
            'slug' => 'one-bedroom',
        ]);
    }

    public function test_can_retrieve_unit_types()
    {
        $this->seed(UnitTypeSeeder::class);

        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/unit-types');

        $response->assertOk()
            ->assertJson([
                'message' => 'Unit types retrieved successfully.',
            ])
            ->assertJsonCount(9, 'data');
    }
}
