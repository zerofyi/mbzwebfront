<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class PolicyController extends Controller
{
    public function show(string $slug)
    {
        return Inertia::render('storefront/policy-detail', [
            'slug' => $slug,
        ]);
    }
}
