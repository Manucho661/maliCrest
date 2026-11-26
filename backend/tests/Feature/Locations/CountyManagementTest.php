<?php

namespace Tests\Feature\Locations;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use App\Models\County;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class CountyManagementTest extends TestCase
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

    public function test_an_admin_can_create_a_county(): void
    {
        $admin = $this->createUserWithRole('admin');


        $token = $admin->createToken('admin-token')->plainTextToken;


        $response = $this->withToken($token)
            ->postJson('/api/counties', [
                'county_name' => 'Mandera',
                'county_code' => '038',
            ]);

        $response->assertCreated();

        $this->assertDatabaseHas('counties', [
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);
    }

    public function test_an_admin_can_update_a_county(): void
    {
        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);

        $response = $this->withToken($token)
            ->putJson("/api/counties/{$county->id}", [
                'county_name' => 'Wajir',
                'county_code' => '008',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('counties', [
            'id' => $county->id,
            'county_name' => 'Wajir',
            'county_code' => '008',
        ]);
    }

    public function test_an_admin_can_delete_a_county(): void
    {
        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Mandera',
            'county_code' => '038',
        ]);

        $response = $this->withToken($token)
            ->deleteJson("/api/counties/{$county->id}");

        $response->assertNoContent();

        $this->assertDatabaseMissing('counties', [
            'id' => $county->id,
        ]);
    }
}
