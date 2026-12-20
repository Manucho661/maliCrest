<?php

namespace App\Http\Controllers;

use App\Http\Requests\Properties\CreatePropertyRequest;
use App\Http\Requests\Properties\UpdatePropertyRequest;
use App\Models\Property;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();

        if ($user->roles()->where('name', 'admin')->exists()) {

            $query = Property::query();
        } elseif ($user->roles()->where('name', 'property_manager')->exists()) {

            $propertyManager = $user->propertyManager;

            $query = Property::where(
                'property_manager_id',
                $propertyManager->id
            );
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized access.',
            ], 403);
        }

        $properties = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $properties,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CreatePropertyRequest $request)
    {
        $validated = $request->validated();

        // Create user
        $property = Property::create([
            'property_name' => $validated['property_name'],
            'property_manager_id' => auth()->user()->propertyManager->id,
            'constituency_id' => $validated['constituency_id'],
            'total_units' => $validated['total_units'],
            'total_floors' => $validated['total_floors'],
        ]);

        return response()->json([
            'message' => 'Property created successfully.',
            'data' => $property
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }


    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePropertyRequest $request, string $id)
    {
        $validated = $request->validated();

        $propertyManager = auth()->user()->propertyManager;

        $property = $propertyManager->properties()->findOrFail($id);

        $property->update($validated);

        return response()->json([
            'message' => 'Property updated successfully.',
            'property' => $property->fresh(),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $propertyManager = auth()->user()->propertyManager;

        $property = $propertyManager->properties()->findOrFail($id);

        $property->delete();

        return response()->json([
            'message' => 'Property deleted successfully.'
        ], 204);
    }
}
