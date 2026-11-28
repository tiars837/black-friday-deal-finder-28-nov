# Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tiars837/black-friday-deal-finder-28-nov/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tiars837/black-friday-deal-finder-28-nov/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal-finder site for Black Friday / Cyber Monday 2026, built for the
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01)
bounty on make.fun.

## What it is

24 real deals, each price checked on **28 Nov 2026** at the named store or in a
deals roundup naming that store. Every deal shows the product, its store, a
link to it there, the sale price, the usual price, the discount, when the price
was checked, and a verdict on whether it is really a deal:

- **REAL DEAL** — 40% off or more, or $500+ saved
- **STRONG PRICE** — 20–39% off
- **ROUTINE SALE** — under 20% off

The site is searchable and filterable by category, store and discount, sortable
by discount, saving or price, and works on desktop and phone. Deal details open
in a panel with the full evidence for the price. Filter state is shareable
through the URL hash (for example `#cat=Audio&min=40` or `#deal=sony-xm5`).

The page makes no network requests: all data lives in `app/deals.js` and all
styling and logic are local files under `app/`.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory app
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, no dependencies) copies `app/` and `screenshots/` into the
output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged). Running it twice
writes byte-identical output.

## Files

- `app/index.html`, `app/style.css`, `app/app.js` — the site
- `app/deals.js` — the 24 verified deals and their check notes
- `main.ts` — the entrypoint program
- `vendor/makefun-frontend.ts` — the kit's dossier library, copied unchanged
- `screenshots/` — renders of the running site

## License

MIT — see `LICENSE`.
