# Changelog — RCVDA Suspensions & Exclusions

## 2026-12-31 — v0.3.6 — Boroughs and year panel no longer covers the charts on phones

- At 600px and narrower the Boroughs and year panel scrolls with the page. It wraps to four rows on a phone, so keeping it fixed hid the charts behind it. It stays fixed on wider screens.

## 2026-12-31 — v0.3.5 — Glossary explanations stay on screen

- An explanation opened from a term near the right-hand edge now slides left to stay inside the window, 8px clear of either edge. On phones it ran off the screen and could not be read.
- Closed explanations no longer take up layout space, so they cannot widen the page on small screens.
- An open explanation now sits above the floating "back to top" and accessibility buttons, which covered part of its text.
- The independent alternative-provision table now fits inside its panel on phones.

## 0.3.4
By-sex panel now lists female first and uses the DESIGN.md sex colours: female dark blue, male turquoise.

## 0.3.3
Permanent exclusions by reason.

- **Permanent exclusion by reason** — a new panel in the permanent-exclusions band, showing the
  recorded reasons for permanent exclusion grouped into the same three families as the suspension-
  reasons panel (disruptive behaviour; violence & abuse; other), per borough.
- The data payload now carries permanent-exclusion reason fields (`build.py` Pass 3 emits
  `perm_all` / `perm_num` / `perm_pct` for both eras); the suspension-reason output is unchanged.
- Both free-school-meals panels now say “current FSM eligibility”, to distinguish the census
  current-eligibility measure from the six-year FSM-ever (Ever6/FSM6) measure.
- **Panel alignment** — panels are now flex columns with the chart block and source line pinned to a
  consistent baseline, so charts bottom-align across a row and the source line no longer rides up when
  a panel has no legend. The “by reason” panel spans full width; the annual-cost legend labels were
  shortened so the cost row aligns.

## 0.3.2
Glossary: the cost-of-exclusion vocabulary is now defined on the dashboard.

- **Cost and alternative-provision terms wired to the glossary** — alternative provision, pupil
  referral unit, alternative provision academy, hospital education, independent / out-of-area
  alternative provision, Section 251, Dedicated Schools Grant, high needs funding, place funding,
  top-up funding and recoupment now appear in the dashboard glossary and auto-link where they occur
  in the cost section.
- Sourced from the shared `rcvda` glossary feed (bundled fallback refreshed to match). The statutory
  terms root to legislation.gov.uk; the funding terms to the DfE high needs operational guide.
- No change to data, charts or layout.

## 0.3.1
Cost-section and layout refinements after first live review.

- **Permanent exclusion by free school meals** — a third panel in the permanent-exclusions band,
  alongside the by-SEN panel (FSM-eligible vs not eligible).
- **"Within the year" paired with "By school phase"** — the termly panel now sits beside the phase
  panel in the Suspensions band (where in the system / when in the year), rather than as a standalone
  band lower down.
- **Cost charts ignore the borough spotlight** — the annual-cost, cost-per-place and lifetime charts
  now show all five boroughs at full strength, since the cross-borough comparison is the point.
- **Lifetime tile relabelled** "Lifetime cost, all years" (was "19 years", which misread as an impact
  horizon rather than the data span); the lifetime bar's upper segment now reads "Up to £370k headline"
  and its tooltip gives the full conservative-to-headline range.
- Spacing restored between the cost panels and the provisional independent-placements panel.

## 0.3.0
Within-year view, SEN permanent exclusions, school counts, and a cost-of-exclusion section.

- **Within the year** — a new termly panel: autumn / spring / summer suspension rate within the latest
  year, each authority against the North East and England (DfE termly data, 2016/17 onward).
- **Permanent exclusion by SEN** — a companion panel in the permanent-exclusions band (EHC plan / SEN
  support / no identified SEN), from the permanent-exclusion figures already carried in the payload.
- **School counts** — the spotlit authority's secondary / primary / special state-funded school counts
  noted on the by-phase panel.
- **The cost of exclusion** — a new section in three layers: the annual cost of alternative provision
  (from each council's Section 251 outturn, decomposed into local AP, independent / out-of-area,
  hospital education and recouped base place funding); the forward education committed by a single
  year's permanent exclusions; and the lifetime cost to the state (exact DfE permanent-exclusion counts
  × IPPR's national per-pupil estimate). Independent / out-of-area placement counts are **provisional,
  pending Freedom of Information responses** from Middlesbrough, Stockton and Darlington (requested
  December 2026), and are clearly marked throughout.
- Section 251, DfE Get Information About Schools and IPPR added to the source registry so the new
  citations link consistently (per the WEB-PLATFORM source-linking rule).

## 0.2.3
Git Updater: added the `GitHub Plugin URI` header so the plugin channel registers on the Community-Led
Research site (the plugin update channel, previously only the theme channel, now resolves there).

## 0.2.2
Cite the dataset DOI on the dashboard footer.

## 0.2.1
- Reworked the year selector to a collapsed toggle (calendar icon + current year + chevron) that opens a
  plain list of years, replacing the native `<select>` — so the time control matches the house idiom used
  by the State of the Sector dashboard and sits tidily at the right of the control bar.

## 0.2.0
Year-aware rebuild.

- The dashboard is now a **time series**: a year selector (default latest) drives the KPIs, every bar
  panel and the choropleth; the trend chart shows the full series 2006/07 onward with the selected year
  marked. Built from the DfE full back-series (each annual release restates 2006/07→latest).
- **Every percentage now carries its underlying numbers** (numerator + denominator): KPI sub-lines,
  every chart tooltip, and the map region tooltips (e.g. "33.0% — 6,835 suspensions of 20,706 pupils").
- **Source citations link consistently** through a single source→URL registry; the ONS Local
  Authority Districts boundary credit is now a link too. (Both are now binding `WEB-PLATFORM.md` rules.)
- Reasons carry the 2019/20 single→multiple-reason methodology break as a per-year basis note.
- Data payload restructured accordingly (year-indexed, counts + rates per panel) and now generated by a
  reproducible `build.py` in the data repo rather than hand-assembled.

## 0.1.1
- Shortened the North East benchmark label on chart axes and legends from “North East (region, incl. Tees Valley)” to “North East” — the full label was too long and was being clipped, making it unreadable. The region's definition (DfE statistical region, which includes Tees Valley) remains in the dashboard lede and glossary.

## 0.1.0
Initial release.

- `[rcvda_suspensions_exclusions]` shortcode renders the Tees Valley suspensions & exclusions
  dashboard: KPI tiles and inline-SVG charts — suspension rate, permanent-exclusion rate and the share
  of pupils suspended at least once by borough; the suspension-rate trend (2015/16–latest, COVID years
  flagged); a by-phase breakdown; reasons grouped into three families (disruptive behaviour / violence
  & abuse / other); breakdowns by sex, free school meals and SEN; days of learning lost; and a
  GSS-keyed suspension-rate choropleth.
- Reads figures and boundaries live from `rcvda/tees-valley-suspensions-exclusions` over the jsDelivr
  CDN, with a bundled fallback; `source="bundled"` for a self-contained render.
- Borough identity colours from rcvda-core tokens; UK Government Analysis Function palette for
  non-identity series; single-hue AF grey sequential for the choropleth fill on a fixed light map plate.
- Redcar & Cleveland spotlit by default (the highest suspension rate of any local authority in England
  in the latest release).
- No external JavaScript libraries.
