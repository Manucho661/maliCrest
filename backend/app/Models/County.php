<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class County extends Model
{
    protected $fillable = [
        'county_name',
        'county_code'
    ];

    public function constituencies()
    {
        return $this->hasMany(Constituency::class);
    }
}
