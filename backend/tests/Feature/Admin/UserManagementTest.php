<?php
namespace Tests\Feature\Admin;

use App\Models\User;
use App\Models\Role;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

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

    public function test_admin_can_deactivate_a_user(): void
    {
        $admin = $this->createUserWithRole('admin');

        $user = User::factory()->create([
            'status' => 'active',
        ]);

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'inactive',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'inactive',
        ]);
    }

    public function test_admin_can_suspend_a_user(): void
    {
        $admin = $this->createUserWithRole('admin');

        $user = User::factory()->create();

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'suspended',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'suspended',
        ]);
    }

    public function test_admin_can_activate_an_inactive_user(): void
    {
        $admin = $this->createUserWithRole('admin');

        $user = User::factory()->create([
            'status' => 'inactive',
        ]);

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'active',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'active',
        ]);
    }

    public function test_property_manager_cannot_change_user_status(): void
    {
        $propertyManager = $this->createUserWithRole('property_manager');

        $user = User::factory()->create();

        $token = $propertyManager->createToken('test-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'suspended',
            ]);

        $response->assertForbidden();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'active',
        ]);
    }

    public function test_unauthenticated_user_cannot_change_user_status(): void
    {
        $user = User::factory()->create();

        $response = $this->patchJson(
            "/api/admin/users/{$user->id}/status",
            ['status' => 'suspended']
        );

        $response->assertUnauthorized();
    }

    public function test_admin_cannot_change_own_account_status(): void
    {
        $admin = $this->createUserWithRole('admin');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$admin->id}/status", [
                'status' => 'suspended',
            ]);

        $response->assertUnprocessable();

        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'status' => 'active',
        ]);
    }

    public function test_admin_cannot_set_an_invalid_account_status(): void
    {
        $admin = $this->createUserWithRole('admin');

        $user = User::factory()->create();

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'blocked',
            ]);

        $response->assertUnprocessable();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'active',
        ]);
    }

    public function test_deactivating_user_revokes_existing_tokens(): void
    {
        $admin = $this->createUserWithRole('admin');

        $user = User::factory()->create();

        $user->createToken('user-token');

        $token = $admin->createToken('admin-token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson("/api/admin/users/{$user->id}/status", [
                'status' => 'inactive',
            ]);

        $response->assertOk();

        $this->assertDatabaseCount('personal_access_tokens', 1);
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'status' => 'inactive',
        ]);
    }
}
