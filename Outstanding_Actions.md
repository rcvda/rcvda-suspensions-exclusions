# RCVDA Suspensions & Exclusions — Outstanding Actions

Plugin-level tracker for `rcvda-suspensions-exclusions` (per the Web Platform split convention: plugin
items live in the plugin's own repo, not the platform-wide tracker). Numbers are local to this file
(**N** prefix).

**Last updated:** 29 December 2026.

## N1. Glossary terms — add suspensions/exclusions language to the canonical glossary

**Status:** DONE (13/12/2026).

The suspensions/exclusions terms (suspension, permanent exclusion, suspension rate, one-plus-suspension
rate, persistent disruptive behaviour, EHC plan, SEN support, free school meals) were added to the
shared `rcvda-glossary` (`glossary.yml`), rebuilt and pushed; the live jsDelivr `rcvda` feed carries
them. `free-school-meals` already existed under the `fpt` scope; on 13/12/2026 its scope was extended
to also cover `rcvda`, `clr`, `bof` so the dashboard resolves it from the `rcvda` feed (rcvda feed →
200 terms). Rebuild + push per the Glossary-Add-Terms routine; purge jsDelivr if needed.

## N2. Permanent-exclusion reasons view

**Status:** DONE (0.3.3, 14/12/2026).

A "Permanent exclusion by reason" panel was added to the permanent-exclusions band, grouping the DfE
permanent-exclusion reasons into the same three families as the suspension-reasons panel (disruptive
behaviour; violence & abuse; other), per borough. The data repo `build.py` Pass 3 now emits
`perm_all` / `perm_num` / `perm_pct` alongside the suspension reason fields (both eras); the
suspension-reason output is unchanged. Note the profiles differ — permanent exclusions are less
disruptive-behaviour-dominated than suspensions, with violence & abuse a larger share in some boroughs.

## N3. Termly / in-year view

**Status:** DONE (0.3.0, 14/12/2026).

`exc_termly_by_geography` autumn/spring/summer split is now surfaced as the "Within the year" panel
(latest term-year, boroughs vs North East and England). Termly data runs from 2016/17.

## N4. Cost of exclusion — firm up independent-AP placement counts on FOI (provisional)

**Status:** OUTSTANDING — awaiting FOI.

The 0.3.0 cost section is live with the independent / out-of-area AP placement **counts** shown as
provisional estimates (spend ÷ a £25k–£50k unit-cost band), pending Freedom of Information responses
from **Middlesbrough, Stockton and Darlington** (requested December 2026, via WhatDoTheyKnow). On
disclosure: replace the estimated counts with the returned figures in `build.py`'s `COST_AP` /
`indep_est` logic, rebuild, and drop the "provisional" framing for those three. The annual AP spend,
per-place cost and lifetime figures are not provisional and need no change. The s251 model parameters
(base place £10,000; IPPR £170k–£370k) live at the top of the data repo `build.py`.

## N6. Glossary — cost / alternative-provision vocabulary

**Status:** DONE (0.3.2, 14/12/2026).

The cost section's vocabulary is now defined in the shared `rcvda-glossary`: eleven new terms — alternative
provision, pupil referral unit, alternative provision academy, hospital education, independent / out-of-area
alternative provision, Section 251, Dedicated Schools Grant, high needs funding, place funding, top-up
funding and recoupment — scoped `rcvda`, `clr`, `bof` (not the Changing Futures strand lenses, so the four
approved deep-dive reports are untouched). The statutory terms root to legislation.gov.uk (AP / PRU /
hospital education → Education Act 1996 s.19; AP academy → Academies Act 2010 s.1C; Section 251 → ASCLA
2009 s.251; DSG → Education Act 2002 s.14); the funding terms source to the DfE High needs funding
operational guide. The same pass re-rooted four existing education terms to their Acts (EYFS → Childcare
Act 2006 s.39; Key Stage 2 & 4 → Education Act 2002 Part 6; Careers Leader → Education Act 1997 s.42A;
Fuel poverty → Warm Homes and Energy Conservation Act 2000 s.1), moving the prior gov.uk links to `org_ref`.
`GLOSS_WIRE` now wires the eleven ids so they populate the glossary panel and auto-link in the cost prose.

## N5. Visual polish (post-first-live)

**Status:** DONE (0.3.1, 14/12/2026).

Addressed after the first live review: the cost charts now ignore the borough spotlight (all five shown
at full strength); the lifetime tile reads "all years" and its upper bar segment reads "Up to £370k
headline" with a full-range tooltip; and spacing was restored between the cost panels and the provisional
placements panel. Also in 0.3.1: permanent exclusion by free school meals added beside the by-SEN panel,
and "Within the year" paired with "By school phase" in the Suspensions band.

## N7. By-sex panel — female-first, DESIGN.md sex colours

**Status:** DONE (0.3.4, 29/12/2026).

The "By sex" panel now lists female before male and uses the DESIGN.md sex colours (female dark
blue, male turquoise), for consistency across the estate.
