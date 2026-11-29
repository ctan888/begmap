# BegMap — Seattle Demo (v0.2)

v0.2: black immersive theme (Esri dark-gray basemap, keyless), and the FULL
taxonomy rendered — all 56 subclasses from the 2026-11-28 research: 46 map pins across
groups A–H plus 12 feed-only cards for the no-location subclasses (kept off the map by design).

A live-map demo for **BegMap**: free food and deep-discount finds for broke-but-working
city people. Seattle first, "free food" first.

**Live demo:** https://begmap.pages.dev (deployed on Cloudflare Pages, same pipeline style as AptSift)

## What this demo shows

- **Map base** — every opportunity is a pin: `place × thing × time window`
- **Two clocks** — the opportunity window (when it's open) vs. the freshness clock
  (how long since someone verified it's still true). Stale pins grey out.
- **One-tap signals** — on every pin: `✅ Still here` (verify / refresh freshness),
  `🙌 I got it!` (anonymous score count), `🚫 Gone`
- **Anonymous density, never exact spots** — "Drop a signal" lets anyone mark free food
  nearby; signals are snapped to a ~700 m grid and rendered as a soft neighborhood glow.
  Strangers see block-level density only.
- **Emotion first** — small wins, being seen, staying in control. No price-comparison
  tooling as the storefront, no ledgers, no accounts in v0.1.

## Seed data

`data.js` — hand-seeded from the 2026-11-28 Seattle freebie taxonomy research:

- Seattle Community Fridge locations, little free pantries
- Northwest Harvest SODO Community Market, Ballard Food Bank,
  University District Food Bank, UW Food Pantry, Community Lunch on Capitol Hill
- Too Good To Go **store layer** pins (TGTG has no public feed — pins show the store
  and its rhythm, the app holds the live bag). Flashfood is intentionally not featured:
  only ~3 Seattle locations.
- Event free food (Seattle Indies free-pizza social) and the corrected McDonald's
  weekly free-fries app rule (no longer Friday-only).

Demo state (verifications, scores, your signals) lives in `localStorage` only.

## Run / deploy

Static site, no build step:

- Local: open `index.html` (or any static server)
- Production: Cloudflare Pages —
  `npx wrangler@3 pages deploy . --project-name begmap --branch main`
  (run on winpc WSL under the unmuteddev Cloudflare account, same as AptSift;
  wrangler@3 because WSL is Ubuntu 20.04 / glibc 2.31)

Map tiles: Esri World Dark Gray (base + reference labels) via Leaflet, darkened with a
CSS filter. Why not CARTO Dark Matter (the AptSift commute line)? As of 2026-11-28 its
keyless tiles serve an "API KEY REQUIRED" watermark — CARTO now wants an api key (that
decision is still open on the AptSift side too). OSM's own tile service ships no themes.
Custom domains begmap.com / www.begmap.com / begmap.app are bound to this Pages project.

## Not in v0.1

Accounts, backend signals API, real TGTG inventory, push reminders, other cities,
no-location deals feed (bank bonuses etc. — deliberately isolated from the map in V1).
