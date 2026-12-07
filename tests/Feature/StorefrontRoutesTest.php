<?php

use Inertia\Testing\AssertableInertia;

test('storefront pages render', function (string $url, string $component) {
    $response = $this->get($url);

    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['/', 'storefront/homepage'],
    ['/products', 'storefront/products'],
    ['/products/1/reviews', 'storefront/reviews'],
    ['/cart', 'storefront/cart'],
    ['/homepage', 'storefront/homepage'],
    ['/account', 'storefront/account'],
    ['/categories', 'storefront/categories'],
    ['/product-details', 'storefront/product-detail'],
    ['/stores', 'storefront/stores'],
    ['/addresses', 'storefront/addresses'],
    ['/checkout', 'storefront/checkout'],
    ['/order-detail', 'storefront/order-detail'],
    ['/checkout/success', 'storefront/order-success'],
    ['/orders', 'storefront/orders'],
    ['/support', 'storefront/support'],
    ['/wishlist', 'storefront/wishlist'],
    ['/profile', 'storefront/profile'],
    ['/notifications', 'storefront/notifications'],
    ['/policies', 'storefront/policies'],
    ['/policy-detail', 'storefront/policy-detail'],
    ['/brands', 'storefront/brands'],
    ['/reset-password', 'storefront/reset-password'],
    ['/store-detail', 'storefront/store-detail'],
    ['/search', 'storefront/search'],
    ['/reviews', 'storefront/reviews'],
    ['/return-request', 'storefront/return-request'],
    ['/error', 'storefront/error'],
    ['/about', 'storefront/about'],
    ['/track-order', 'storefront/track-order'],
    ['/payment-failed', 'storefront/payment-failed'],
    ['/verify-email', 'storefront/verify-email'],
    ['/newsettings', 'storefront/settings'],
    ['/welcome', 'storefront/welcome'],
]);

test('storefront auth pages render through Fortify', function (string $url, string $component) {
    $response = $this->get($url);

    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['/login', 'storefront/login'],
    ['/register', 'storefront/register'],
    ['/forgot-password', 'storefront/forgot-password'],
    ['/reset-password/test-token', 'storefront/reset-password'],
]);

test('guests are redirected from protected pages', function () {
    $this->get('/dashboard')->assertRedirect('/login');
    $this->get('/email/verify')->assertRedirect('/login');
});
