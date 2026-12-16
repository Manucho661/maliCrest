<?php

namespace App\Http\Controllers\Locations;

use App\Models\County;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CountyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $counties = County::all();
        return response()->json([
            'message' => 'Counties retrieved successfully.',
            'data' => $counties
        ], 200);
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
    public function store(Request $request)
    {
        $validated = $request->validate(
            [
                'county_name' => ['required', 'string', 'max:255', 'unique:counties,county_name'],
                'county_code' => ['required', 'string', 'size:3', 'unique:counties,county_code'],
            ]

        );

        $county = County::create($validated);

        return response()->json([
            'message' => 'County created successfully.',
            'data' => $county
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $county = County::with('constituencies')
        ->findorFail($id);
        return response()->json([
            'message' => 'County retrieved successfully.',
            'data' => $county
        ], 200);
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
    public function update(Request $request, string $id)
    {
        $county = County::findorFail($id);
        $validated = $request->validate(
            [
                'county_name' => ['required', 'string', 'max:255', Rule::unique('counties', 'county_name')->ignore($county->id)],
                'county_code' => ['required', 'string', 'size:3', Rule::unique('counties', 'county_code')->ignore($county->id)],
            ]

        );

        $county->update($validated);

        return response()->json([
            'message' => 'County updated successfully.',
            'data' => $county
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $county = County::findorFail($id);
        $county->delete();

        return response()->json([
            'message' => 'County deleted successfully.',
            'data' => $county
        ], 204);
    }
}
