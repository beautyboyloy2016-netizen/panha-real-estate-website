---
name: testing-realestate-app
description: Bring the Panha Real Estate frontend + Laravel API up locally and exercise the user-facing flows (homepage hero / sticky docked search, listing pages, search submit, property detail). Use when verifying UI or API changes end-to-end.
---

# Testing the Panha Real Estate app

## Stack at a glance

- **Backend:** Laravel 12 + Sanctum + SQLite, repo `panha-realestate-api`, runs on `http://127.0.0.1:8000`.
- **Frontend:** Next.js 16 + React 19 + Tailwind v4 + TypeScript, repo `panha-real-estate-website`, runs on `http://localhost:3000`.
- **API base URL:** the frontend reads `NEXT_PUBLIC_API_URL` (set to `http://127.0.0.1:8000/api` for local testing). If you don't set it, `lib/api.ts` falls back to `http://localhost:8000/api`.

## Boot order (assuming both repos already cloned and dependencies installed)

```bash
# Backend
cd ~/repos/panha-realestate-api
php artisan migrate:fresh --seed   # only if you want a clean DB
php artisan serve --host=127.0.0.1 --port=8000 &

# Frontend
cd ~/repos/panha-real-estate-website
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api npm run dev &
```

Wait for `▲ Ready in` on the frontend before navigating. Sanity-check both:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/api/properties   # 200
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000                   # 200
```

## Seeded test data

After `migrate:fresh --seed` the DB has:

- **74 properties** (mix of For Sale / For Rent, many tagged `villa`, `apartment`, `condo`, `townhouse`).
- **21 projects** (new developments).
- **14 news articles**, **9 users**, **75 settings**.
- **Admin user:** `admin@login.com` / `Admin@123`. Other roles follow the same pattern (`Manager@123`, `Editor@123`, `User@123`). The old README claim of `demo@realestate.com / password` is incorrect.

## Pages to hit during a smoke test

| URL | What to verify |
| --- | --- |
| `/` | Hero search renders; scrolling past hero reveals a sticky docked search bar at `top-16` that mirrors hero state. |
| `/buy`, `/rent`, `/condo`, `/boreys`, `/land`, `/commercial`, `/new-development` | Each renders a `<QuickSearchBar />` at the top; counts + cards come from the API. |
| `/buy?search=villa` | Filtering works; "48 premium listings" drops to "13 premium listings" (all titles contain "Villa"). |
| `/property/<id>` | Property detail loads with images, price, beds/baths, features. |
| `/login` | `admin@login.com / Admin@123` returns a token; `localStorage` gets `auth_token`. |

## Important things to test when changing search / nav / responsive UI

1. **Sticky docked bar** appears only after scrolling past hero, mirrors hero state, and disappears when scrolled back to top.
2. **Search submit** from any search bar should navigate to `/buy?search=...&listing_type=For+Sale` (or `/rent` for Rent tab).
3. **Responsive variants** — see `testing-responsive-tailwind` skill for the right way to verify Tailwind `sm:`/`md:` switches.
4. **Navbar sticky** — the navbar uses `position: sticky; top: 0;`. If you touch `app/layout.tsx`, make sure `<html>` doesn't have `h-full` (it breaks the parent overflow chain that sticky needs).

## Known traps

- **Font Awesome vs Tailwind:** `.fas { display: inline-block }` overrides Tailwind's responsive utilities when classes are applied directly to the `<i>` element. Always wrap icon and text variants in plain `<span>` elements and put the responsive classes on the spans.
- **Build pipeline:** `npm run build` passes. `npm run lint` reports ~28 errors + 9 warnings (mostly `any` types) — these are pre-existing and will not block typical PRs.
- **Backend tests:** `php artisan test` is broken Breeze scaffolding (19 errors, 4 failures). No real test coverage exists.
- **Hardcoded LAN IPs were removed** from `lib/api.ts` and `next.config.ts`. If you re-introduce a default, use `http://localhost:8000/api` not a private network IP.

## Devin Secrets Needed

None for local testing. All access is via local services on the VM.
