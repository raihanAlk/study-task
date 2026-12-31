<?php

use App\Http\Controllers\taskController;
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

Route::get('/', [taskController::class, 'index'])->name('task.index');
Route::post('/tasks', [taskController::class, 'store'])->name('task.store');
Route::patch('/tasks/{task}', [taskController::class, 'update'])->name('task.update');
Route::delete('tasks/{task}', [taskController::class, 'destroy'])->name('task.destroy');