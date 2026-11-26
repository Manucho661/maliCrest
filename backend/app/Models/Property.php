<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    use HasFactory;

    protected $fillable = [
        'property_name',
        'property_manager_id',
        'constituency_id',
        'total_units',
        'total_floors',
    ];

    public function propertyManager(){
        return $this->belongsTo(PropertyManager::class);
    }
}
