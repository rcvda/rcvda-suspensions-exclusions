# RCVDA Suspensions & Exclusions — Outstanding Actions

Plugin-level tracker for `rcvda-suspensions-exclusions` (per the Web Platform split convention: plugin
items live in the plugin's own repo, not the platform-wide tracker). Numbers are local to this file
(**N** prefix).

**Last updated:** 14 December 2026.

## N1. Glossary terms — add suspensions/exclusions language to the canonical glossary

**Status:** DONE (13/12/2026).

The suspensions/exclusions terms (suspension, permanent exclusion, suspension rate, one-plus-suspension
rate, persistent disruptive behaviour, EHC plan, SEN support, free school meals) were added to the
shared `rcvda-glossary` (`glossary.yml`), rebuilt and pushed; the live jsDelivr `rcvda` feed carries
them. `free-school-meals` already existed under the `fpt` scope; on 13/12/2026 its scope was extended
to also cover `rcvda`, `clr`, `bof` so the dashboard resolves it from the `rcvda` feed (rcvda feed →
200 terms). Rebuild + push per the Glossary-Add-Terms routine; purge jsDelivr if needed.

## N2. Rebind permanent-exclusion reasons (deferred)

**Status:** OUTSTANDING / deferred.

The reasons panel groups *suspension* reasons into three families. The DfE source also carries
permanent-exclusion reasons; a later pass could add a permanent-exclusion reasons view if the Task
Force wants it. (Permanent exclusion *by SEN* was added in 0.3.0; this item remains only for the
reasons breakdown.)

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

## N5. Visual polish (post-first-live)

**Status:** DONE (0.3.1, 14/12/2026).

Addressed after the first live review: the cost charts now ignore the borough spotlight (all five shown
at full strength); the lifetime tile reads "all years" and its upper bar segment reads "Up to £370k
headline" with a full-range tooltip; and spacing was restored between the cost panels and the provisional
placements panel. Also in 0.3.1: permanent exclusion by free school meals added beside the by-SEN panel,
and "Within the year" paired with "By school phase" in the Suspensions band.
