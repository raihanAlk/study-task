<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use PhpParser\Node\Expr\Cast;

class task extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subjects',
        'description',
        'is_completed',
        'date',
    ];

    protected $cast = [
        'is_actived' => 'boolean',
        'date' => 'date:y-m-d',
    ];
}
