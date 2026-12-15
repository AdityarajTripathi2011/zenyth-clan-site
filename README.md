# ZENYTH — Roblox Dueling Grounds clan site

A single-page static website for ZENYTH, a Roblox Dueling Grounds clan. The style is chrome on black. There is no framework and no build step.

## Files

- `index.html` — all sections and copy
- `styles.css` — theme, layout and responsive rules
- `script.js` — mobile menu, scroll reveal, tryout form validation, logo fallback
- `assets/zenyth-logo.png` — clan emblem (nav, hero, footer). This file is not in the repo yet. The page shows a plain "Z" stand-in until the PNG is added.

## How to open

- Double-click `index.html`, or
- Run a local server in this folder: `python3 -m http.server 3000`, then open `http://localhost:3000`.

The site also works on any static host, such as GitHub Pages.

## Placeholders that need real data

Search for `PLACEHOLDER` in `index.html` and `TODO` in `script.js`.

- Clan tag: `[Z]` (nav and footer)
- Member names, roles and ranks: 8 roster cards
- Leadership names: 4 seats read "VACANT SEAT"
- Member counts: Community Members, Verified Roster, Active Squads (now `0`)
- War record: `0–0` in the stats band
- Discord invite link: nav button, hero CTA, footer, affiliations
- Social links: Roblox group, YouTube, Instagram, TikTok
- Server regions: footer line
- Tryout form endpoint: `TODO` block in `script.js`

## Safety

ZENYTH staff will never ask for a Roblox password, account PIN, email codes or ROBLOSECURITY cookie.

## Disclaimer

ZENYTH is an independent gaming clan. ZENYTH is not affiliated with, endorsed by or sponsored by Roblox Corporation or the developers of Roblox Dueling Grounds.
