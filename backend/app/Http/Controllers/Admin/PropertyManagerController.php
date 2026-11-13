<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class PropertyManagerController extends Controller
{
    public function index()
    {
        $propertyManagers = User::whereHas('roles', function ($query) {
            $query->where('name', 'property_manager');
        })
            ->latest()
            ->paginate(15);

        return response()->json([
            'message' => 'Property managers retrieved successfully',
            'data' => $propertyManagers
        ], 200);
    }
}
