<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Role;
use Database\Seeders\RoleSeeder;

class FeatureTestCase extends TestCase
{
    /**
     * A basic feature test example.
     */
    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RoleSeeder::class);
    }

    protected function createUserWithRole(string $role)
    {
        $user = User::factory()->create();

        $role = Role::where('name', $role)->firstOrFail();

        $user->roles()->attach($role->id);

        return $user;
    }
}
