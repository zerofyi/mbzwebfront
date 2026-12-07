# Moving this design into the main Mobile Bazar app

This repo is the test webfront for the main app. When the design is ready,
move it over and delete this repo. This guide says what moves, what does
not, and what to run after the move.

## What moves

- `resources/js/**` — everything except the generated Wayfinder output
  (`resources/js/actions/`, `resources/js/routes/`, `resources/js/wayfinder/`),
  which is gitignored. Regenerate it in the main repo (below).
- `resources/css/app.css`
- `resources/views/app.blade.php`
- The storefront routes in `routes/web.php` (the `Route::inertia(...)` lines
  for the storefront pages, the `/policies/{slug}` route, and the
  `PolicyController` it uses). Do not copy the whole file — the main repo
  has its own auth/dashboard routes.
- The exception-handler block in `bootstrap/app.php` (renders the
  `storefront/error` Inertia page for 403/404/419/500/503). Port the block,
  not the whole file.
- `components.json`, the `paths` in `tsconfig.json`, and the Vite plugin set
  in `vite.config.ts` — merge these into the main repo's files, do not
  overwrite them.

## What must NOT move or overwrite the main repo

- `app/` — the main repo has the real models, controllers and services.
  This repo's backend is stock Laravel starter kit plus the Fortify wiring
  (see below) and `PolicyController`.
- `config/` (except merging the Inertia/Vite bits above), `database/`,
  `routes/settings.php`, `routes/console.php`, `tests/`.

## Auth wiring (already done here, replicate the idea, not the files)

Fortify's views point at the storefront auth pages: `/login`, `/register`,
`/forgot-password`, `/reset-password/{token}`, `/email/verify` all render
`storefront/*` pages. There is only one auth flow — the old `/newlogin`
and `/newregister` routes are deleted. Two-factor challenge and confirm
password still use the stock `auth/*` pages (no storefront design exists
for them yet).

## After the move, in the main repo

```bash
composer install
npm install
cp .env.example .env   # then fill in real values; see .env.example notes
php artisan key:generate
php artisan wayfinder:generate
npm run build          # php must be on PATH — Wayfinder shells out to `php`
```

## Demo mode vs live mode

`BACKEND_ENABLED = false` in `resources/js/config/storefront.ts`. While it
is false, every page renders from `resources/js/config/sample/*` and the
listing page filters that sample catalog client-side (`lib/filters.ts`:
`applyDemoFilters`). Flip it to `true` and wire the controllers when the
backend exists — the pages already expect server props of the same shape.

## Verification status (2026-12-07)

- `npx tsc --noEmit`: zero errors (with `noUnusedLocals` /
  `noUnusedParameters` on)
- `npm run build`: pass
- `vendor/bin/pint --test`: pass (58 files)
- `vendor/bin/pest`: 77 tests, 437 assertions, all pass — including a
  route test for every storefront page
- Served locally: `/`, `/products` (incl. `?category=`, `?q=`, `?deal=`),
  `/login`, `/policies/terms`, `/checkout/success`, `/products/2/reviews`
  all return 200; stock migrations run clean
- Demo filtering verified by a throwaway Vitest run (4 tests, removed
  after): category, search, deal, condition, brands, price, battery, and
  the derived listing titles
- NOT verified: a real browser walkthrough of the full storefront, real
  backend data (no Product/Order/Cart models exist here yet), live deploy
