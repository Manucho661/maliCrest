<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserManagementController extends Controller
{
    public function updateStatus(Request $request, User $user)
    {
        $validated = $request->validate([
            'status' => 'required|in:active,inactive,suspended',
        ]);

        // Prevent admins from changing their own account status.
        if ($request->user()->id === $user->id) {
            return response()->json([
                'message' => 'You cannot change your own account status.',
            ], 422);
        }

        $user->status = $validated['status'];
        $user->save();

        // Revoke existing Sanctum tokens for inactive/suspended users.
        if ($user->status !== 'active') {
            $user->tokens()->delete();
        }

        return response()->json([
            'message' => 'User account status updated successfully.',
            'user' => [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'surname' => $user->surname,
                'email' => $user->email,
                'status' => $user->status,
            ],
        ], 200);
    }
}
