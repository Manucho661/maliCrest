<?php

namespace Database\Seeders;
use App\Models\Constituency;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ConstituencySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $constituencies = [
            [
                'Constituency_name' => 'Nyali',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Dagoreti',
                'county_id' => 2
            ],
            [
                'Constituency_name' => 'Sirisia',
                'county_id' => 3
            ],
            [
                'Constituency_name' => 'Kondele',
                'county_id' => 4
            ],

        ];

        foreach ($constituencies as $constituency) {
            Constituency::firstOrCreate(
                [
                    'Constituency_name' => $constituency['Constituency_name'],
                ],
                [
                    'county_id' => $constituency['county_id'],
                ]
            );
        }
    }
}
