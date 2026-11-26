<?php

namespace Tests\Feature\Locations;

use Database\Seeders\RoleSeeder;
use App\Models\Role;
use App\Models\User;
use App\Models\County;
use App\Models\Constituency;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ConstituencyManagementTest extends TestCase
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

    public function test_an_admin_can_create_a_Constituency(): void
    {
        $admin = $this->createUserWithRole('admin');


        $token = $admin->createToken('admin-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Bungoma',
            'county_code' => '039',
        ]);

        $response = $this->withToken($token)
            ->postJson('/api/constituencies', [
                'Constituency_name' => 'Sirisia',
                'county_id' => $county->id,
            ]);

        $response->assertCreated();

        $this->assertDatabaseHas('constituencies', [
            'Constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);
    }

    public function test_an_admin_can_update_a_Constituency(): void
    {
        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $county = County::create([
            'county_name' => 'Bungoma',
            'county_code' => '039',
        ]);

        $Constituency = Constituency::create([
            'Constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);

        $response = $this->withToken($token)
            ->putJson("/api/constituencies/{$Constituency->id}", [
                'Constituency_name' => 'Kimilili',
                'county_id' => $county->id,
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('constituencies', [
            'id' => $Constituency->id,
            'Constituency_name' => 'Kimilili',
            'county_id' => $county->id,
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

        $Constituency = Constituency::create([
            'Constituency_name' => 'Sirisia',
            'county_id' => $county->id,
        ]);

        $response = $this->withToken($token)
            ->deleteJson("/api/constituencies/{$Constituency->id}");

        $response->assertNoContent();

        $this->assertDatabaseMissing('Constituencies', [
            'id' => $Constituency->id,
        ]);
    }
}
