<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;


class RegistrationTest extends TestCase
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
    public function test_user_can_register_with_valid_data(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User surnme',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'role' => $role->name,
        ]);

        $response->assertCreated();

        $this->assertDatabaseHas('users', [
            'first_name' => 'Test User',
            'surname' => 'Test User surnme',
            'email' => 'test@example.com',
            'phone_number' => '712345678',
            'country_code' => "+254",
        ]);

        $user = User::where(
            'email',
            'test@example.com'
        )->firstOrFail();

        $this->assertTrue(
            Hash::check('SecurePass123!', $user->password)
        );

        $this->assertTrue(
            $user->roles()->where('roles.id', $role->id)->exists()
        );
    }

    public function test_registration_rejects_duplicate_email(): void
    {
        User::factory()->create([
            'email' => 'existing@example.com',
        ]);

        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Another User',
            'surname' => 'Another User surnme',
            'email' => 'existing@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors(['email']);

        $this->assertDatabaseCount('users', 1);
    }

    public function test_registration_rejects_missing_required_fields(): void
    {
        $response = $this->postJson('/api/register', []);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors([
            'first_name',
            'email',
            'password',
            'role',
        ]);
    }

    public function test_registration_fails_when_password_is_too_short(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'Pas123!',
            'password_confirmation' => 'Pas123!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors(['password']);
    }

    public function test_registration_fails_when_password_lacks_uppercase_letter(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'securepass123!',
            'password_confirmation' => 'securepass123!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors(['password']);
    }

    public function test_registration_fails_when_password_lacks_number(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePassSecu!',
            'password_confirmation' => 'SecurePassSecu!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors(['password']);
    }

    public function test_registration_fails_when_password_lacks_lowercase_letter(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SECUREPASS123!',
            'password_confirmation' => 'SECUREPASS123!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors(['password']);
    }

    public function test_registration_fails_when_password_is_missing_symbol(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123',
            'password_confirmation' => 'SecurePass123',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors(['password']);
    }

    public function test_registration_rejects_password_confirmation_mismatch(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'DifferentPass123!',
            'role' => $role->name,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors([
            'password',
        ]);

        $this->assertDatabaseMissing('users', [
            'email' => 'test@example.com',
        ]);
    }

    public function test_registration_rejects_nonexistent_role_ids(): void
    {
        $response = $this->postJson('/api/register', [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'role' => 'nonexistent',
        ]);

        $response->assertUnprocessable();

        $this->assertDatabaseMissing('users', [
            'email' => 'test@example.com',
        ]);
    }


    public function test_registration_is_rate_limited_after_five_attempts(): void
    {
        $role = Role::firstOrCreate([
            'name' => 'tenant',
        ]);

        $registrationData = [
            'first_name' => 'Test User',
            'surname' => 'Test User Surname',
            'email' => 'test@example.com',
            'country_code' => "+254",
            'phone_number' => '712345678',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'role' => $role->name,
        ];

        // The first five requests should pass the rate limiter.
        // They may still fail validation or succeed at registration.
        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $response = $this->postJson(
                '/api/register',
                $registrationData
            );

            $this->assertNotSame(
                429,
                $response->status(),
                "Registration attempt {$attempt} was unexpectedly rate-limited."
            );
        }

        // The sixth request should be blocked.
        $response = $this->postJson(
            '/api/register',
            $registrationData
        );

        $response->assertStatus(429);
    }
}
