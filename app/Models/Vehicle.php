<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'image_url',
        'price_per_hour',
        'description',
        'specs',
        'is_available',
    ];
    // $casts automatically converts fields into the correct data type when you fetch them from the database
    protected $casts = [
        'specs' => 'array',
        'is_available' => 'boolean',
        'price_per_day' => 'decimal:2',
    ];
}
