# Mobile Bazar — Webfront (test design repo)

The storefront design for the Mobile Bazar main app, built as a standalone
Laravel + Inertia + React app so the design can be finished here first and
then moved into the main repo. When the move is done, this repo gets deleted.
See [MOVE-GUIDE.md](MOVE-GUIDE.md) for exactly what moves and what does not.

## Stack

Laravel 13 · PHP ^8.3 (use PHP 8.4) · Inertia 3 · React 19 · Tailwind 4 ·
shadcn (new-york, neutral) · Fortify · Wayfinder · Pest 5 · Pint

## Run it

```bash
composer install
npm install
cp .env.example .env   # fill in real values; see the notes inside
php artisan key:generate
php artisan wayfinder:generate
npm run build          # php must be on PATH — Wayfinder shells out to `php`
php artisan serve
```

## Demo mode vs live mode

`BACKEND_ENABLED = false` in `resources/js/config/storefront.ts`. While it
is false, every page renders from `resources/js/config/sample/*` and the
listing page filters that sample catalog client-side (`lib/filters.ts`).
Flip it to `true` and wire the controllers when the backend exists — the
pages already expect server props of the same shape.

The design system lives in `resources/js/components/storefront/`
(140+ components). Shared code: `resources/js/{hooks,lib,config,types}/`.
Pages: `resources/js/pages/storefront/` (35 pages).

## Verification (2026-12-07)

- `npx tsc --noEmit`: zero errors (`noUnusedLocals` / `noUnusedParameters` on)
- `npm run build`: pass
- `vendor/bin/pint --test`: pass (58 files)
- `vendor/bin/pest`: 77 tests, 437 assertions, all pass
- Served locally: `/`, `/products` (incl. `?category=`, `?q=`, `?deal=`),
  `/login`, `/policies/terms`, `/checkout/success`, `/products/2/reviews`
  all return 200; stock migrations run clean
- Not verified: a real browser walkthrough of the full storefront, real
  backend data (no Product/Order/Cart models exist here yet), live deploy
