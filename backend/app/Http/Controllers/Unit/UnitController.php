<?php

namespace App\Http\Controllers\Unit;
use App\Models\Unit;
use App\Http\Requests\Unit\CreateUnitRequest;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UnitController extends Controller
{
    public function store(CreateUnitRequest $request)
    {
        $validated = $request->validated();

        $unit = Unit::create($validated);

        return response()->json([
            'message' => 'Unit created successfully.',
            'data' => $unit
        ], 201);
    }
}
