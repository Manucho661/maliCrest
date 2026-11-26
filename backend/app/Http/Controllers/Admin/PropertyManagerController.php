<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PropertyManager;
use Illuminate\Http\Request;

class PropertyManagerController extends Controller
{
    public function index()
    {
       $propertyManagers = PropertyManager::with('user')
        ->withCount('properties')
        ->latest()
        ->paginate(15);

    return response()->json([
        'message' => 'Property managers retrieved successfully',
        'data' => $propertyManagers
    ], 200);

    }
}
