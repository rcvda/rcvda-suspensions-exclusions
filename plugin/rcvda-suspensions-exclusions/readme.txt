=== RCVDA Suspensions & Exclusions ===
Contributors: RCVDA
Requires at least: 6.0
Tested up to: 6.6
Stable tag: 0.3.6
License: MIT

A living dashboard of school suspensions and permanent exclusions across the five Tees Valley authorities.

== Description ==
Renders the Tees Valley suspensions & exclusions picture via the [rcvda_suspensions_exclusions]
shortcode: KPI tiles and hand-built SVG charts — suspension rate, permanent-exclusion rate and the
share of pupils suspended at least once by borough; the suspension-rate trend; a by-phase breakdown;
reasons grouped into three families; breakdowns by sex, free school meals and SEN; days of learning
lost; a within-year (termly) view; permanent exclusions by SEN, free school meals and reason; school counts; an indicative,
provisional cost-of-exclusion section; and a GSS-keyed choropleth of suspension rate as need. Redcar &
Cleveland is spotlit by default.

Data is read live from the public open-data repo rcvda/tees-valley-suspensions-exclusions over the
jsDelivr CDN, with a bundled copy inside the plugin as an automatic fallback. New DfE releases are
folded into that repo, so the dashboard stays current with no change to the site.

Borough identity colours come from rcvda-core's shared Tees Valley colour tokens (so the scale is
consistent estate-wide and tracks dark mode); non-identity series (phase, reason family, sex, FSM, SEN)
use the UK Government Analysis Function accessible palette, and the suspension-rate choropleth uses a
single-hue Analysis-Function grey sequential on a fixed light map plate. No external JavaScript libraries.

The cost-of-exclusion section draws on each council's DfE Section 251 outturn, DfE Get Information About
Schools, and IPPR's national lifetime-cost estimate; independent / out-of-area alternative-provision
placement counts are provisional pending Freedom of Information responses and are marked as such.

== Shortcode ==
[rcvda_suspensions_exclusions]                   — the Tees Valley dashboard, live
[rcvda_suspensions_exclusions source="bundled"]  — self-contained from the bundled copy
[rcvda_suspensions_exclusions ref="v0.2.0"]      — pin live data to a specific git ref
[rcvda_suspensions_exclusions title="none"]      — suppress the masthead heading

== Changelog ==

= 0.3.6 =
On phones the Boroughs and year panel now scrolls with the page instead of staying fixed over the charts.

= 0.3.5 =
Glossary explanations near the right-hand edge now stay on screen on phones instead of being cut off.

= 0.3.4 =
By-sex panel now lists female first and uses the DESIGN.md sex colours: female dark blue, male turquoise.

= 0.3.3 =
Permanent exclusion by reason: a new panel in the permanent-exclusions band showing recorded reasons
for permanent exclusion grouped into the same three families as the suspension-reasons panel (disruptive
behaviour; violence & abuse; other), per borough. Permanent-exclusion reason data was added to the
payload; suspension reasons are unchanged.

= 0.3.2 =
Glossary: the cost-of-exclusion vocabulary — alternative provision, pupil referral unit, AP academy,
hospital education, independent / out-of-area AP, Section 251, Dedicated Schools Grant, high needs
funding, place funding, top-up funding and recoupment — is now defined in the dashboard glossary and
auto-links in the cost section. Bundled glossary fallback refreshed. No data, chart or layout change.

= 0.3.1 =
Cost-section and layout refinements after first live review: permanent exclusion by free school meals
(beside the by-SEN panel); "Within the year" paired with "By school phase"; cost charts now show all five
boroughs at full strength (ignore the spotlight); lifetime tile relabelled "all years" with a full-range
tooltip; spacing restored around the provisional placements panel.

= 0.3.0 =
Within-year (termly) view, permanent exclusions by SEN, school counts, and a new cost-of-exclusion
section (annual AP cost from Section 251 outturn; forward education commitment; lifetime cost via IPPR's
national estimate applied to exact DfE exclusion counts). Independent / out-of-area AP placement counts
are provisional pending FOI (Middlesbrough, Stockton, Darlington) and clearly marked. Section 251, GIAS
and IPPR added to the source registry.

= 0.2.3 =
Git Updater: added the GitHub Plugin URI header so the plugin channel registers on the Community-Led
Research site.

= 0.2.2 =
Cite the dataset DOI on the dashboard footer.

= 0.2.1 =
Year selector reworked to a collapsed toggle (calendar icon + current year + chevron) that opens a plain
list of years, in place of the native dropdown — matching the house time-control idiom and tidier in the
control bar.

= 0.2.0 =
Year-aware rebuild. A year selector (default latest) drives the KPIs, bar panels and choropleth; the
trend chart shows the full 2006/07-onward series with the selected year marked. Every percentage now
shows its numerator and denominator (KPI sub-lines, chart tooltips and the map). Source citations link
consistently through one source-to-URL registry (incl. the ONS boundary credit). Reasons flag the
2019/20 single-to-multiple-reason methodology break. Payload is year-indexed (counts + rates) and
generated by a reproducible build.py in the data repo.

= 0.1.1 =
Shortened the North East benchmark label on chart axes and legends to "North East" (the full label was
clipping); the region's definition stays in the lede and glossary.

= 0.1.0 =
Initial release. KPI tiles, inline-SVG charts (suspension rate, permanent-exclusion rate, % suspended
at least once, trend, by phase, reason families, sex, FSM, SEN, days of learning lost) and a GSS-keyed
suspension-rate choropleth, read live from rcvda/tees-valley-suspensions-exclusions with a bundled
fallback. Borough identity colours from rcvda-core tokens; Analysis-Function palette for non-identity
series; single-hue AF grey sequential for the choropleth fill. Redcar & Cleveland spotlit by default.
