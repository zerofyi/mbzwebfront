<?php

use App\Http\Controllers\PolicyController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'storefront/homepage')->name('home');
Route::inertia('/products', 'storefront/products');
Route::inertia('/products/{id}/reviews', 'storefront/reviews');
Route::inertia('/cart', 'storefront/cart');
Route::inertia('/homepage', 'storefront/homepage');
Route::inertia('/account', 'storefront/account');
Route::inertia('/categories', 'storefront/categories');
Route::inertia('/product-details', 'storefront/product-detail');
Route::inertia('/stores', 'storefront/stores');
Route::inertia('/addresses', 'storefront/addresses');
Route::inertia('/checkout', 'storefront/checkout');
Route::inertia('/order-detail', 'storefront/order-detail');
Route::inertia('/checkout/success', 'storefront/order-success');
Route::inertia('/orders', 'storefront/orders');
Route::inertia('/support', 'storefront/support');
Route::inertia('/wishlist', 'storefront/wishlist');
Route::inertia('/profile', 'storefront/profile');
Route::inertia('/notifications', 'storefront/notifications');
Route::inertia('/policies', 'storefront/policies');
Route::get('/policies/{slug}', [PolicyController::class, 'show']);
Route::inertia('/policy-detail', 'storefront/policy-detail');
Route::inertia('/brands', 'storefront/brands');
Route::inertia('/reset-password', 'storefront/reset-password');
Route::inertia('/store-detail', 'storefront/store-detail');
Route::inertia('/search', 'storefront/search');
Route::inertia('/reviews', 'storefront/reviews');
Route::inertia('/return-request', 'storefront/return-request');
Route::inertia('/error', 'storefront/error');
Route::inertia('/about', 'storefront/about');
Route::inertia('/track-order', 'storefront/track-order');
Route::inertia('/payment-failed', 'storefront/payment-failed');
Route::inertia('/verify-email', 'storefront/verify-email');
Route::inertia('/newsettings', 'storefront/settings');
Route::inertia('/welcome', 'storefront/welcome');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
