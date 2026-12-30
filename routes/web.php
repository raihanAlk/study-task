<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/ping', function() {
    return Inertia::render('ping', [
    'message' => 'koneksi laravel inertia berhasil',
    'timestamp' =>now()->toDateTimeString(),
    ]);
});
