<?php

namespace Database\Seeders;

use App\Models\UnitType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class UnitTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $unitTypes = [
            ['name' => 'Bedsitter', 'category' => 'residential'],
            ['name' => 'Studio', 'category' => 'residential'],
            ['name' => 'One Bedroom', 'category' => 'residential'],
            ['name' => 'Two Bedroom', 'category' => 'residential'],
            ['name' => 'Three Bedroom', 'category' => 'residential'],
            ['name' => 'Four Bedroom', 'category' => 'residential'],
            ['name' => 'Shop', 'category' => 'commercial'],
            ['name' => 'Office', 'category' => 'commercial'],
            ['name' => 'Warehouse', 'category' => 'industrial'],
        ];

        foreach ($unitTypes as $unitType) {
            UnitType::firstOrCreate(
                ['slug' => Str::slug($unitType['name'])],
                [
                    'name' => $unitType['name'],
                ]
            );
        }
    }
}