<?php

namespace App\Http\Controllers\Locations;

use App\Models\Constituency;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ConstituencyController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate(
            [
                'Constituency_name' => ['required', 'string', 'max:255'],
                'county_id' => ['required', 'exists:counties,id'],
            ]

        );

        $county = Constituency::create($validated);

        return response()->json([
            'message' => 'Constituency created successfully.',
            'data' => $county
        ], 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $county = Constituency::findorFail($id);
        $validated = $request->validate(
            [
                'Constituency_name' => ['required', 'string', 'max:255'],
                'county_id' => ['required', 'exists:counties,id'],
            ]

        );

        $county->update($validated);

        return response()->json([
            'message' => 'Constituency updated successfully.',
            'data' => $county
        ], 200);
    }

      /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $county = Constituency::findorFail($id);
        $county->delete();

        return response()->json([
            'message' => 'Constituency deleted successfully.',
            'data' => $county
        ], 204);
    }
}
