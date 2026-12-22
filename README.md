# Mile Zero (GTA 6 guide)

> Branch `mile-zero`: new name and road-sign look, pending approval. `main` is still the 3.0.0 design.

Fan reference for playing GTA 6 the Red Dead way. The **Mechanics** tab runs in play order: settings, controls, gunplay, hand-to-hand, stealth, Focus, the car-as-horse inventory, body upkeep, people, driving, wanted levels and heat, Criminal Profile, robberies and money. Three more tabs: **Unlocks** (gameplay unlocks by chapter), **Fun Stuff** (rare clothes, tattoos and easter eggs that don't change play) and **Garage** (standout vehicles, garages and car-buyer checklists).

**Live:** https://gorgon.live/gta6/ (the old /gta6-field-guide/ address forwards from the hub repo)

- **Controller toggle:** PlayStation (default) or Xbox. Every button in the guide switches, including buttons inside sentences.
- **Control scheme toggle:** Default, Classic or Left-handed, the game's three presets (Settings › Control Scheme). Left-handed mirrors sticks, bumpers, triggers and stick clicks. Classic swaps the rows the in-game Control Scheme screen lists as changed; those rows are highlighted. Prose uses scheme-aware tokens (`{melee}`, `{guard}`, `{crouch}`, `{run}`) that resolve per scheme.
- **Move demos:** "▶ Show me" buttons open an animated controller that plays a move's inputs step by step. Six signature moves add comic panels (solid figures, one per step plus a result). Demo data lives in `DEMOS` (steps of `[token, mode]`, optional `f` pose from `FIG` and `c` cues); tokens resolve through the same scheme logic as the text.
- **Confidence:** only unconfirmed things are tagged (Unverified); untagged means confirmed. The data keeps `'v'` (confirmed), `'r'` (reported, one source) and `'u'` (untested). Each card has a `conf`, and an untagged line takes it. The page tags a whole card only when every line shown in it is unverified, otherwise each unverified line; Show › Hide unverified (stored as `conf: 'verified'`) hides them. Conflicting sources are listed in the footer's Sources panel.
- **Links in text:** write `((label|https://…))` in any row or note; it renders as a link that opens in a new tab.
- **Search and folding:** a search box above the Field Guide (`/` focuses it) filters to matching lines and opens folded cards. Any card folds from the ▾ on its title; folded cards are saved in `fold` (`sectionId|card title`).
- **Garage tab (`#garage`):** all 281 standout vehicles in the game's 25 sets, plus 20 garages, with Found / Kept / Owned ticks, filters and edition toggles (Ultimate Edition, GTA+, Pre-order bonus). Data lives in `STANDOUTS` (rows of `[set, name, type, area, where, GTABoss slug, edition, chapter, conf, note]`), `GARAGES`, `PICKS` and `RULES`. Map links go to GTABoss (`https://www.gtaboss.gg/gta-6/map/standout-vehicles-<slug>`); an empty slug means no page was found. Story-linked rows lock by chapter (see below). **Selling cars** has the buyers (`BUYERS`) and checklists for Moses' request list (`MOSES`: `[id, car, where, listing price]`) and Randy's Wish List (`WISH`), chapter-locked. Picks also has a best-car-per-job card (`JOBS`) and GTABoss's top 11 fully upgraded (`BEST`: `[name, role, rating, bags, register, tracker, [[Standout, chapter, note]], conf]`); Standout names there jump to the list.
- **Unlocks (`#unlocks`) and Fun Stuff (`#fun`):** data in `UNLOCKS` and `FUN` (`{ id, name, kind, ch, conf, gets, where, when, how, src: [[label, https url]], see: [[label, #anchor]], needs, notes }`), rendered by `renderTab`; groups by chapter (`U_GROUPS`). One home per unlock: other sections link with `((label|#u-id))` or `((label|#f-id))`, which `jumpTo` handles across views. Only list a source you're sure carries the info. Got-it ticks are saved in `got`.
- **Story chapters:** a first-visit picker and a Story selector (Ch 1–5 · Show Everything) hide story-linked items past your chapter behind 🔒 stubs. Items take a chapter as `ch` (rows: `R(..., ch)`, notes: `[text, conf, demo, ch]`, cards and targets: `ch:`, standouts index 7, garages index 8): `0`/absent = not story-linked, `1`–`5` = from that chapter, `6` = after the story, `'x'` = unconfirmed. `6` and `'x'` only show with Show Everything.
- **Map link:** "Go to GTABoss Map" in the header opens https://www.gtaboss.gg/gta-6/map in a new tab.
- **Phones, tablets and touch screens:** at 900 px and below, on screens 560 px tall or less, and on any touch screen, the Story / Controller / Control scheme / Show controls fold behind one summary button beside the view tabs. Landscape phones get a shorter header; touch screens get 36 px+ tap targets.
- **App:** installable (iPhone: Safari › Share › Add to Home Screen; Chrome/Edge: Install app) and works offline. `manifest.webmanifest`, `sw.js` (cache `gta6-guide-<version>`; bump it on each release so old caches clear; the page is fetched with `no-cache` and a toast offers a reload when a new worker takes over) and `icons/` (`icon.svg`, `apple-touch-icon.png` 180, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). The installed app skips the shared nav bar. iOS keeps the app's storage separate from Safari's, so **Copy my save / Load a save** moves it.
- **Look:** synthwave beach. Sunset sky, striped sun and palm silhouettes; slow breathing glow, off under reduced motion.

## Storage

`localStorage` key `gta6-field-guide`, schema-versioned (`schema: 6`): `{ schema, platform: 'ps' | 'xb', scheme: 'default' | 'classic' | 'left', conf: 'all' | 'verified', own: { ue, gtap, pre }, found: { slug: 1 }, kept: { slug: 1 }, garages: { id: 1 }, moses: { id: 1 }, wish: { slug: 1 }, fold: { key: 1 }, got: { id: 1 }, hideFound, hideCant, hideGot, chapter: 1–5 | 'all' | null }`. Schema 1 saves migrate with `conf: 'all'`; schema 1–2 saves start the Garage fields empty; schema 1–3 saves get `chapter: null`, which opens the chapter picker once; schema 1–4 saves start `moses`, `wish` and `fold` empty; schema 1–5 saves start `got` empty. Migrations go in `load()`. No backend.

## Stack

Single `index.html` plus `manifest.webmanifest`, `sw.js` and `icons/`; vanilla JS, no build step. Google Fonts (Orbitron, Space Grotesk, Inter) is the only external request; GTABoss map links open in a new tab. Loads the shared `../nav.js` bar on gorgon.live in the browser (not in the installed app) and fails silently elsewhere.

## Companion

The Notion GTA 6 cheatsheet is updated with every release. The PDF cheatsheet is retired.

Unofficial; not affiliated with Rockstar Games or Take-Two Interactive.
