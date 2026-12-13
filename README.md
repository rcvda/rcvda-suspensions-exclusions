# rcvda-suspensions-exclusions

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25151431.svg)](https://doi.org/10.5281/zenodo.25151431)

WordPress plugin rendering RCVDA's **suspensions & exclusions** dashboard for the five Tees Valley
local authorities via the `[rcvda_suspensions_exclusions]` shortcode — KPI tiles, hand-built inline-SVG
charts and a GSS-keyed choropleth, with no external JavaScript libraries.

Data is read live from the public open-data repo
[`rcvda/tees-valley-suspensions-exclusions`](https://github.com/rcvda/tees-valley-suspensions-exclusions)
over the jsDelivr CDN, with a bundled copy inside the plugin as a fallback.

## Install / update

Releases are built by GitHub Actions on a `vX.Y.Z` tag (`.github/workflows/release.yml` runs
`build/build.sh`, which refreshes the bundled data and packages `dist/rcvda-suspensions-exclusions.zip`).
The plugin advertises updates to Git Updater via its `Update URI` header. A version bump is **not
shipped** until its `vX.Y.Z` tag/release exists — pushing `main` only advertises it.

## Layout

- `plugin/rcvda-suspensions-exclusions/` — the plugin (PHP shortcode, `assets/css/sx.css`,
  `assets/js/sx.js`, bundled `assets/data/`).
- `build/build.sh` — refresh bundled data from the sibling data repo or jsDelivr, then package the zip.
- `dist/` — build output (git-ignored; CI rebuilds on release).

## Colours

Borough identity colours come from rcvda-core's shared Tees Valley tokens (DESIGN.md), with hex
fallbacks for standalone. Non-identity series use the UK Government Analysis Function accessible
palette; the suspension-rate choropleth uses a single-hue AF grey sequential on a fixed light plate.
See `_Standards_Org/DESIGN.md`.
