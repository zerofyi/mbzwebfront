<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'storefront/index')->name('home');
Route::inertia('/products', 'storefront/products');







Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
