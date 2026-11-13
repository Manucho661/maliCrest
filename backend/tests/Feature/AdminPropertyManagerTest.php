<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminPropertyManagerTest extends TestCase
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

    public function test_admin_can_register(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'admin',
        ]);
        $response = $this->postJson('/api/register', [
            'first_name' => 'Admin User',
            'surname' => 'Admin Surname',
            'email' => 'admin@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'role' => $role->name,
        ]);

        $response->assertStatus(201);

        $this->assertDatabaseHas('users', [
            'first_name' => 'Admin User',
            'surname' => 'Admin Surname',
            'email' => 'admin@example.com',
            'phone_number' => '712345678',
            'country_code' => "+254",
        ]);

        $user = User::where(
            'email',
            'admin@example.com'
        )->firstOrFail();

        $this->assertTrue(
            Hash::check('SecurePass123!', $user->password)
        );

        $this->assertTrue(
            $user->roles()->where('roles.id', $role->id)->exists()
        );
    }

    public function test_admin_can_retrieve_property_managers(): void
    {
        // Create an admin user
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $adminUser = User::factory()->create();
        $adminUser->roles()->attach($adminRole);

        // Create some property managers
        $propertyManagerRole = Role::firstOrCreate(['name' => 'property_manager']);
        User::factory()->count(5)->create()->each(function ($user) use ($propertyManagerRole) {
            $user->roles()->attach($propertyManagerRole);
        });

        // Act as the admin user and make a GET request to retrieve property managers
        $response = $this->actingAs($adminUser)->getJson('/api/admin/property-managers');

        // Assert that the response is successful and contains the expected data
        $response->assertStatus(200);
        $response->assertJsonStructure([
            'message',
            'data' => [
                'current_page',
                'data' => [
                    '*' => [
                        'id',
                        'first_name',
                        'surname',
                        'email',
                    ],
                ],
                'last_page',
                'per_page',
                'total',
            ],
        ]);
    }
    public function test_property_manager_cannot_retrieve_property_managers(): void
    {
        $propertyManager = User::factory()->create();

        $propertyManagerRole = Role::firstOrCreate(['name' => 'property_manager']);

        $propertyManager->roles()->attach($propertyManagerRole->id);

        $response = $this->actingAs($propertyManager)
            ->getJson('/api/admin/property-managers');

        $response->assertForbidden();
    }
}
