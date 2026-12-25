<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginUserRequest;
use Google\Client as GoogleClient;
use App\Http\Requests\RegisterUserRequest;
use App\Http\Requests\ResetPasswordRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Models\Role;

class AuthenticationController extends Controller
{
    public function register(RegisterUserRequest $request)
    {
        $validated = $request->validated();

        $user = DB::transaction(function () use ($validated) {

            // Create user
            $user = User::create([
                'first_name' => $validated['first_name'],
                'email' => $validated['email'],
                'surname' => $validated['surname'],
                'country_code' => $validated['country_code'] ?? '254',
                'phone_number' => $validated['phone_number'],
                'password' => Hash::make($validated['password']),
            ]);

            // Get role
            $role = Role::where('name', $validated['role'])->firstOrFail();

            // Assign role
            $user->roles()->attach($role->id);

            // Create role-specific record
            switch ($role->name) {

                case 'property_manager':
                    $user->propertyManager()->create([]);
                    break;

                case 'tenant':
                    $user->tenant()->create([]);
                    break;

                case 'service_provider':
                    // Implement when you create the service_providers table
                    break;
            }

            return $user;
        });

        $token = $user->createToken(
            'malicrest-api',
            ['*'],
            now()->addDays(7)
        )->plainTextToken;

        return response()->json([
            'message' => 'Registration successful.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'surname' => $user->surname,
                'email' => $user->email,
                'role' => $validated['role'],
            ],
        ], 201);
    }

    public function login(LoginUserRequest $request)
    {
        $validated = $request->validated();

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid email or password.',
            ], 401);
        }

        // Check whether the user's account is suspended
        if ($user->status === 'suspended') {
            return response()->json([
                'message' => 'Your account has been suspended. Please contact the administrator.',
                'suspension_reason' => $user->suspension_reason,
            ], 403);
        }

        // Check whether the user's account is active
        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'Your account is not active. Please contact the administrator.',
            ], 403);
        }

        $token = $user->createToken(
            'malicrest-api',
            ['*'],
            now()->addDays(7)
        )->plainTextToken;

        return response()->json([
            'message' => 'Login successful.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'surname' => $user->surname,
                'email' => $user->email,
                'role' => $user->roles()->pluck('name')->first(),
            ],
        ], 200);
    }

    public function googleLogin(Request $request)
    {
        // 1. Validate incoming Google credential
        $validated = $request->validate([
            'credential' => ['required', 'string'],
        ]);

        // 2. Verify Google's ID token
        $googleClient = new GoogleClient([
            'client_id' => config('services.google.client_id'),
        ]);

        try {
            $payload = $googleClient->verifyIdToken(
                $validated['credential']
            );
        } catch (\Throwable $e) {
            $payload = false;
        }

        // 3. Reject invalid or unverified Google accounts
        if (
            !$payload ||
            empty($payload['email']) ||
            !($payload['email_verified'] ?? false)
        ) {
            return response()->json([
                'message' => 'Invalid Google authentication.',
            ], 401);
        }

        // 4. Find an existing MaliCrest user
        $user = User::where(
            'email',
            strtolower($payload['email'])
        )->first();

        if (!$user) {
            return response()->json([
                'message' => 'No MaliCrest account exists with this Google email. Please register first.',
            ], 401);
        }

        // Check whether the user's account is active
        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'Your account is not active. Please contact the administrator.',
            ], 403);
        }

        // 5. Generate Sanctum token
        $token = $user->createToken(
            'malicrest-api',
            ['*'],
            now()->addDays(7)
        )->plainTextToken;

        // 6. Return authenticated user details
        return response()->json([
            'message' => 'Login successful.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'surname' => $user->surname,
                'email' => $user->email,
                'role' => $user->roles()->pluck('name')->first(),
            ],
        ], 200);
    }

    public function resetPassword(ResetPasswordRequest $request)
    {
        $validated = $request->validated();

        $user = User::where('email', $validated['email'])->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found.',
            ], 404);
        }

        $user->password = Hash::make($validated['password']);
        $user->save();

        return response()->json([
            'message' => 'Password reset successful.',
        ], 200);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }
}
