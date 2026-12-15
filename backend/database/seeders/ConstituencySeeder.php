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
            // mombasa county constituencies
            [
                'Constituency_name' => 'Changamwe',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Jomvu',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Kisauni',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Nyali',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Likoni',
                'county_id' => 1
            ],
            [
                'Constituency_name' => 'Mvita',
                'county_id' => 1
            ],

            // kwale county constituencies
            [
                'Constituency_name' => 'Msambweni',
                'county_id' => 2
            ],
            [
                'Constituency_name' => 'Matuga',
                'county_id' => 2
            ],
            [
                'Constituency_name' => 'Kinango',
                'county_id' => 2
            ],
            // kilifi county constituencies
            [
                'Constituency_name' => 'Kilifi North',
                'county_id' => 3
            ],
            [
                'Constituency_name' => 'Kilifi South',
                'county_id' => 3
            ],
            [
                'Constituency_name' => 'Kaloleni',
                'county_id' => 3
            ],
            [
                'Constituency_name' => 'Rabai',
                'county_id' => 3
            ],
            [
                'Constituency_name' => 'Ganze',
                'county_id' => 3
            ],

            // tana river county constituencies
            [
                'Constituency_name' => 'Bura',
                'county_id' => 4
            ],
            [
                'Constituency_name' => 'Galole',
                'county_id' => 4
            ],
            [
                'Constituency_name' => 'Garsen',
                'county_id' => 4
            ],

            // lamu county constituencies
            [
                'Constituency_name' => 'Lamu East',
                'county_id' => 5
            ],
            [
                'Constituency_name' => 'Lamu West',
                'county_id' => 5
            ],
            // taita taveta county constituencies
            [
                'Constituency_name' => 'Mwatate',
                'county_id' => 6
            ],
            [
                'Constituency_name' => 'Voi',
                'county_id' => 6
            ],
            [
                'Constituency_name' => 'Taveta',
                'county_id' => 6
            ],
            // garissa county constituencies
            [
                'Constituency_name' => 'Garissa Township',
                'county_id' => 7
            ],
            [
                'Constituency_name' => 'Lagdera',
                'county_id' => 7
            ],
            [
                'Constituency_name' => 'Balambala',
                'county_id' => 7
            ],
            [
                'Constituency_name' => 'Dadaab',
                'county_id' => 7
            ],
            [
                'Constituency_name' => 'Fafi',
                'county_id' => 7
            ],
            // wajir county constituencies
            [
                'Constituency_name' => 'Wajir North',
                'county_id' => 8
            ],
            [
                'Constituency_name' => 'Wajir West',
                'county_id' => 8
            ],
            [
                'Constituency_name' => 'Wajir East',
                'county_id' => 8
            ],
            [
                'Constituency_name' => 'Wajir South',
                'county_id' => 8
            ],
            [
                'Constituency_name' => 'Tarbaj',
                'county_id' => 8
            ],
            // mandera county constituencies
            [
                'Constituency_name' => 'Mandera East',
                'county_id' => 9
            ],
            [
                'Constituency_name' => 'Mandera North',
                'county_id' => 9
            ],
            [
                'Constituency_name' => 'Mandera South',
                'county_id' => 9
            ],
            [
                'Constituency_name' => 'Mandera West',
                'county_id' => 9
            ],
            // marsabit county constituencies
            [
                'Constituency_name' => 'North Horr',
                'county_id' => 10
            ],
            [
                'Constituency_name' => 'Saku',
                'county_id' => 10
            ],
            [
                'Constituency_name' => 'Laisamis',
                'county_id' => 10
            ],
            // isiolo county constituencies
            [
                'Constituency_name' => 'Isiolo North',
                'county_id' => 11
            ],
            [
                'Constituency_name' => 'Isiolo South',
                'county_id' => 11
            ],
            // meru county constituencies
            [
                'Constituency_name' => 'Igembe North',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Igembe Central',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Igembe South',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Tigania East',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Tigania West',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Buuri',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Meru Central',
                'county_id' => 12
            ],
            [
                'Constituency_name' => 'Meru South',
                'county_id' => 12
            ],
            // tharaka nithi county constituencies
            [
                'Constituency_name' => 'Chuka/Igambang\'ombe',
                'county_id' => 13
            ],
            [
                'Constituency_name' => 'Tharaka',
                'county_id' => 13
            ],
            // embu county constituencies
            [
                'Constituency_name' => 'Manyatta',
                'county_id' => 14
            ],
            [
                'Constituency_name' => 'Runyenjes',
                'county_id' => 14
            ],
            [
                'Constituency_name' => 'Mbeere North',
                'county_id' => 14
            ],
            [
                'Constituency_name' => 'Mbeere South',
                'county_id' => 14
            ],
            // kitui county constituencies
            [
                'Constituency_name' => 'Kitui Central',
                'county_id' => 15
            ],
            [
                'Constituency_name' => 'Kitui West',
                'county_id' => 15
            ],
            [
                'Constituency_name' => 'Kitui South',
                'county_id' => 15
            ],
            [
                'Constituency_name' => 'Kitui East',
                'county_id' => 15
            ],
            [
                'Constituency_name' => 'Mwingi North',
                'county_id' => 15
            ],
            [
                'Constituency_name' => 'Mwingi West',
                'county_id' => 15
            ],
            // machakos county constituencies
            [
                'Constituency_name' => 'Mavoko',
                'county_id' => 16
            ],
            [
                'Constituency_name' => 'Machakos Town',
                'county_id' => 16
            ],
            [
                'Constituency_name' => 'Yatta',
                'county_id' => 16
            ],
            [
                'Constituency_name' => 'Mwala',
                'county_id' => 16
            ],
            [
                'Constituency_name' => 'Kathiani',
                'county_id' => 16
            ],
            // makueni county constituencies
            [
                'Constituency_name' => 'Makueni',
                'county_id' => 17
            ],
            [
                'Constituency_name' => 'Kibwezi East',
                'county_id' => 17
            ],
            [
                'Constituency_name' => 'Kibwezi West',
                'county_id' => 17
            ],
            [
                'Constituency_name' => 'Mbooni',
                'county_id' => 17
            ],
            [
                'Constituency_name' => 'Kaiti',
                'county_id' => 17
            ],
            // nyandarua county constituencies
            [
                'Constituency_name' => 'Ol Kalou',
                'county_id' => 18
            ],
            [
                'Constituency_name' => 'Kinangop',
                'county_id' => 18
            ],
            [
                'Constituency_name' => 'Ndaragwa',
                'county_id' => 18
            ],
            // nyeri county constituencies
            [
                'Constituency_name' => 'Tetu',
                'county_id' => 19
            ],
            [
                'Constituency_name' => 'Kieni',
                'county_id' => 19
            ],
            [
                'Constituency_name' => 'Nyeri Town',
                'county_id' => 19
            ],
            [
                'Constituency_name' => 'Mathira',
                'county_id' => 19
            ],
            // kirinyaga county constituencies
            [
                'Constituency_name' => 'Kirinyaga Central',
                'county_id' => 20
            ],
            [
                'Constituency_name' => 'Kirinyaga East',
                'county_id' => 20
            ],
            [
                'Constituency_name' => 'Kirinyaga West',
                'county_id' => 20
            ],
            // muranga county constituencies
            [
                'Constituency_name' => 'Kangema',
                'county_id' => 21
            ],
            [
                'Constituency_name' => 'Kiharu',
                'county_id' => 21
            ],
            [
                'Constituency_name' => 'Mathioya',
                'county_id' => 21
            ],
            [
                'Constituency_name' => 'Murang\'a South',
                'county_id' => 21
            ],
            // kiambu county constituencies
            [
                'Constituency_name' => 'Kiambu',
                'county_id' => 22
            ],
            [
                'Constituency_name' => 'Githunguri',
                'county_id' => 22
            ],
            [
                'Constituency_name' => 'Kiambaa',
                'county_id' => 22
            ],
            [
                'Constituency_name' => 'Kabete',
                'county_id' => 22
            ],
            [
                'Constituency_name' => 'Limuru',
                'county_id' => 22
            ],
            // turkana county constituencies
            [
                'Constituency_name' => 'Turkana North',
                'county_id' => 23
            ],
            [
                'Constituency_name' => 'Turkana Central',
                'county_id' => 23
            ],
            [
                'Constituency_name' => 'Turkana South',
                'county_id' => 23
            ],
            [
                'Constituency_name' => 'Turkana East',
                'county_id' => 23
            ],
            [
                'Constituency_name' => 'Loima',
                'county_id' => 23
            ],
            [
                'Constituency_name' => 'Turkana West',
                'county_id' => 23
            ],
            // west pokot county constituencies
            [
                'Constituency_name' => 'Kapenguria',
                'county_id' => 24
            ],
            [
                'Constituency_name' => 'Kacheliba',
                'county_id' => 24
            ],
            [
                'Constituency_name' => 'Pokot South',
                'county_id' => 24
            ],
            [
                'Constituency_name' => 'Sigor',
                'county_id' => 24
            ],
            // samburu county constituencies
            [
                'Constituency_name' => 'Samburu East',
                'county_id' => 25
            ],
            [
                'Constituency_name' => 'Samburu West',
                'county_id' => 25
            ],
            [
                'Constituency_name' => 'Samburu North',
                'county_id' => 25
            ],
            // trans nzoia county constituencies
            [
                'Constituency_name' => 'Kwanza',
                'county_id' => 26
            ],
            [
                'Constituency_name' => 'Saboti',
                'county_id' => 26
            ],
            [
                'Constituency_name' => 'Endebess',
                'county_id' => 26
            ],
            [
                'Constituency_name' => 'Cherangany',
                'county_id' => 26
            ],

            // ausin gishu county constituencies
            [
                'Constituency_name' => 'Ainabkoi',
                'county_id' => 27
            ],
            [
                'Constituency_name' => 'Kapseret',
                'county_id' => 27
            ],
            [
                'Constituency_name' => 'Moiben',
                'county_id' => 27
            ],
            [
                'Constituency_name' => 'Turbo',
                'county_id' => 27
            ],
            // Elgeyo Marakwet county constituencies
            [
                'Constituency_name' => 'Keiyo North',
                'county_id' => 28
            ],
            [
                'Constituency_name' => 'Keiyo South',
                'county_id' => 28
            ],
            [
                'Constituency_name' => 'Marakwet East',
                'county_id' => 28
            ],
            [
                'Constituency_name' => 'Marakwet West',
                'county_id' => 28
            ],

            // nandi county constituencies
            [
                'Constituency_name' => 'Aldai',
                'county_id' => 29
            ],
            [
                'Constituency_name' => 'Nandi Hills',
                'county_id' => 29
            ],
            [
                'Constituency_name' => 'Chesumei',
                'county_id' => 29
            ],
            [
                'Constituency_name' => 'Emgwen',
                'county_id' => 29
            ],
            [
                'Constituency_name' => 'Mosop',
                'county_id' => 29
            ],
            // baringo county constituencies
            [
                'Constituency_name' => 'Baringo North',
                'county_id' => 30
            ],
            [
                'Constituency_name' => 'Baringo Central',
                'county_id' => 30
            ],
            [
                'Constituency_name' => 'Baringo South',
                'county_id' => 30
            ],
            [
                'Constituency_name' => 'Mogotio',
                'county_id' => 30
            ],
            [
                'Constituency_name' => 'Tiaty',
                'county_id' => 30
            ],
            //    laikipia county constituencies
            [
                'Constituency_name' => 'Laikipia East',
                'county_id' => 31
            ],
            [
                'Constituency_name' => 'Laikipia West',
                'county_id' => 31
            ],
            [
                'Constituency_name' => 'Laikipia North',
                'county_id' => 31
            ],
            // nakuru county constituencies
            [
                'Constituency_name' => 'Naivasha',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Nakuru Town East',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Nakuru Town West',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Subukia',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Rongai',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Molo',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Njoro',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Kuresoi North',
                'county_id' => 32
            ],
            [
                'Constituency_name' => 'Kuresoi South',
                'county_id' => 32
            ],
            // narok county constituencies
            [
                'Constituency_name' => 'Narok North',
                'county_id' => 33
            ],
            [
                'Constituency_name' => 'Narok South',
                'county_id' => 33
            ],
            [
                'Constituency_name' => 'Narok East',
                'county_id' => 33
            ],
            [
                'Constituency_name' => 'Narok West',
                'county_id' => 33
            ],
            // kajiado county constituencies
            [
                'Constituency_name' => 'Kajiado North',
                'county_id' => 34
            ],
            [
                'Constituency_name' => 'Kajiado Central',
                'county_id' => 34
            ],
            [
                'Constituency_name' => 'Kajiado East',
                'county_id' => 34
            ],
            [
                'Constituency_name' => 'Kajiado West',
                'county_id' => 34
            ],
            // kericho county constituencies
            [
                'Constituency_name' => 'Ainamoi',
                'county_id' => 35
            ],
            [
                'Constituency_name' => 'Bureti',
                'county_id' => 35
            ],
            [
                'Constituency_name' => 'Belgut',
                'county_id' => 35
            ],
            [
                'Constituency_name' => 'Arror',
                'county_id' => 35
            ],
            // bomet county constituencies
            [
                'Constituency_name' => 'Bomet East',
                'county_id' => 36
            ],
            [
                'Constituency_name' => 'Bomet West',
                'county_id' => 36
            ],
            [
                'Constituency_name' => 'Chepalungu',
                'county_id' => 36
            ],
            [
                'Constituency_name' => 'Sotik',
                'county_id' => 36
            ],
            [
                'Constituency_name' => 'Konoin',
                'county_id' => 36
            ],
            // kakamega county constituencies
            [
                'Constituency_name' => 'Lugari',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Likuyani',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Malava',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Shinyalu',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Ikolomani',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Lurambi',
                'county_id' => 37
            ],
            [
                'Constituency_name' => 'Navakholo',
                'county_id' => 37
            ],
            // vihiga county constituencies

            [
                'Constituency_name' => 'Emuhaya',
                'county_id' => 38
            ],
            [
                'Constituency_name' => 'Hamisi',
                'county_id' => 38
            ],
            [
                'Constituency_name' => 'Luanda',
                'county_id' => 38
            ],
            [
                'Constituency_name' => 'Sabatia',
                'county_id' => 38
            ],
            [
                'Constituency_name' => 'Vihiga',
                'county_id' => 38
            ],
            // bungoma county constituencies
            [
                'Constituency_name' => 'Bumula',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Kabuchai',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Webuye East',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Webuye West',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Kimilili',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Tongaren',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Mt. Elgon',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Bungoma East',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Bungoma North',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Bungoma South',
                'county_id' => 39
            ],
            [
                'Constituency_name' => 'Bungoma West',
                'county_id' => 39
            ],
            // busia county constituencies
            [
                'Constituency_name' => 'Budalangi',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Matayos',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Nambale',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Butula',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Funyula',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Teso North',
                'county_id' => 40
            ],
            [
                'Constituency_name' => 'Teso South',
                'county_id' => 40
            ],
            // siaya county constituencies
            [
                'Constituency_name' => 'Alego Usonga',
                'county_id' => 41
            ],
            [
                'Constituency_name' => 'Bondo',
                'county_id' => 41
            ],
            [
                'Constituency_name' => 'Gem',
                'county_id' => 41
            ],
            [
                'Constituency_name' => 'Rarieda',
                'county_id' => 41
            ],
            [
                'Constituency_name' => 'Ugenya',
                'county_id' => 41
            ],
            [
                'Constituency_name' => 'Ugunja',
                'county_id' => 41
            ],
            // kisumu county constituencies
            [
                'Constituency_name' => 'Kisumu East',
                'county_id' => 42
            ],
            [
                'Constituency_name' => 'Kisumu West',
                'county_id' => 42
            ],
            [
                'Constituency_name' => 'Kisumu Central',
                'county_id' => 42
            ],
            // homa bay county constituencies
            [
                'Constituency_name' => 'Homa Bay Town',
                'county_id' => 43
            ],
            [
                'Constituency_name' => 'Ndhiwa',
                'county_id' => 43
            ],
            [
                'Constituency_name' => 'Rangwe',
                'county_id' => 43
            ],
            [
                'Constituency_name' => 'Suba North',
                'county_id' => 43
            ],
            [
                'Constituency_name' => 'Suba South',
                'county_id' => 43
            ],
            // migori county constituencies
            [
                'Constituency_name' => 'Suna East',
                'county_id' => 44
            ],
            [
                'Constituency_name' => 'Suna West',
                'county_id' => 44
            ],
            [
                'Constituency_name' => 'Awendo',
                'county_id' => 44
            ],
            [
                'Constituency_name' => 'Rongo',
                'county_id' => 44
            ],
            [
                'Constituency_name' => 'Nyatike',
                'county_id' => 44
            ],
            // kisii county constituencies
            [
                'Constituency_name' => 'Bonchari',
                'county_id' => 45
            ],
            [
                'Constituency_name' => 'Bobasi',
                'county_id' => 45
            ],
            [
                'Constituency_name' => 'Nyaribari Chache',
                'county_id' => 45
            ],
            [
                'Constituency_name' => 'Nyaribari Masaba',
                'county_id' => 45
            ],
            [
                'Constituency_name' => 'Kitutu Chache North',
                'county_id' => 45
            ],
            [
                'Constituency_name' => 'Kitutu Chache South',
                'county_id' => 45
            ],
            // nyamira county constituencies
            [
                'Constituency_name' => 'Nyamira North',
                'county_id' => 46
            ],
            [
                'Constituency_name' => 'Nyamira South',
                'county_id' => 46
            ],
            // nairobi county constituencies
            [
                'Constituency_name' => 'Westlands',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Kasarani',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Embakasi East',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Embakasi West',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Embakasi Central',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Embakasi South',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Langata',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Dagoretti North',
                'county_id' => 47
            ],
            [
                'Constituency_name' => 'Dagoretti South',
                'county_id' => 47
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
