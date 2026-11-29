# DESIGN.md — Ajinkya App Hub

## 1. Purpose & Audience
A fast, zero-clutter hub for Ajinkya's free, open-source Windows desktop trading and execution apps (`FXJournal`, `Hammer Pro Journal`, `ECN Execution Trainer`), built to scale cleanly as new apps are added to `src/data/projects.ts`.

## 2. Art Direction (`one-motif`)
- **Motif:** A trapezoid folder tab (`clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 100%, 0 100%)`) and matching chamfered corners.
- **Rule of One:** Every section has a single distinct job—no repeated download cards or filler copy.
  1. **Hero (`FolderStackHero`):** Interactive tabbed folder stack for instant app selection and primary `.exe` download.
  2. **Showcase (`AppShowcase`):** Live HTML `data-ui` product fragments (no fake screenshots) for testing each app's core workflow.
  3. **Release Matrix (`ReleaseTable`):** Clean tabular `.exe` / `.msi` file list pushed right.
  4. **Footer (`SiteFooter`):** Large block-constructed `AJINKYA` mark on deep olive.

## 3. Typography (`Switzer`)
- **Font:** `Switzer` (weights 400, 500, 600) via Fontshare.
- **Display:** Weight `600`, tracking `-0.04em`, leading `0.95`, sentence case.
- **Body:** Weight `400` (`500` for emphasis), minimum `16px`, leading `1.5`, tracking `-0.005em`.
- **Minimum UI text:** `13px` (`0.8125rem`). Tabular figures (`tabular-nums`) for versions and file sizes.

## 4. Color Tokens (`Blush, sage, slate`)
- `--bg`: `#a6b3bc` (Slate ground)
- `--surface`: `#b2bdc5` (Light slate)
- `--ink`: `#1c1c1c` (Charcoal ink)
- `--muted`: `#38424a` (Slate muted ink, >= 4.5:1 contrast)
- `--accent`: `#2c3620` (Deep olive)
- `--accent-ink`: `#e3e2da` (Warm cream ink on olive)
- `--field-2`: `#b7c8be` (Sage)
- `--field-3`: `#d6c4b8` (Blush)
- `--stage`: `#121518` (Dark terminal surface for `data-ui` fragments)

## 5. House Rules
- No hairline dividers (`border-t`, `border-b`, `divide-y`) outside `data-ui` fragments—separate with space and flat color fields.
- No eyebrow labels, no `01/02/03` numbering, no gradients, no drop shadows at rest.
- All headlines 2 lines or fewer at desktop (`1440px`), tablet (`768px`), and mobile (`390px`).
- All interactive controls must work via keyboard and pass `taste/scripts/lint.mjs` and `taste/scripts/inspect.mjs`.
