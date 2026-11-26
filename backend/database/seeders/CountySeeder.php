<?php

namespace Database\Seeders;

use App\Models\County;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CountySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $counties = [
            [
                'county_name' => 'Mombasa',
                'county_code' => '01'
            ],
            [
                'county_name' => 'Nairobi',
                'county_code' => '47'
            ],
            [
                'county_name' => 'Bungoma',
                'county_code' => '39'
            ],
            [
                'county_name' => 'Kisumu',
                'county_code' => '42'
            ],

        ];

        foreach ($counties as $county) {
            County::firstOrCreate(
                [
                    'county_name' => $county['county_name'],
                ],
                [
                    'county_code' => $county['county_code'],
                ]
            );
        }
    }
}
