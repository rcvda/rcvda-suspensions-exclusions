=== RCVDA Suspensions & Exclusions ===
Contributors: RCVDA
Requires at least: 6.0
Tested up to: 6.6
Stable tag: 0.1.0
License: GPLv2 or later

A living dashboard of school suspensions and permanent exclusions across the five Tees Valley authorities.

== Description ==
Renders the Tees Valley suspensions & exclusions picture via the [rcvda_suspensions_exclusions]
shortcode: KPI tiles and hand-built SVG charts — suspension rate, permanent-exclusion rate and the
share of pupils suspended at least once by borough; the suspension-rate trend; a by-phase breakdown;
reasons grouped into three families; breakdowns by sex, free school meals and SEN; days of learning
lost; and a GSS-keyed choropleth of suspension rate as need. Redcar & Cleveland is spotlit by default.

Data is read live from the public open-data repo rcvda/tees-valley-suspensions-exclusions over the
jsDelivr CDN, with a bundled copy inside the plugin as an automatic fallback. New DfE releases are
folded into that repo, so the dashboard stays current with no change to the site.

Borough identity colours come from rcvda-core's shared Tees Valley colour tokens (so the scale is
consistent estate-wide and tracks dark mode); non-identity series (phase, reason family, sex, FSM, SEN)
use the UK Government Analysis Function accessible palette, and the suspension-rate choropleth uses a
single-hue Analysis-Function grey sequential on a fixed light map plate. No external JavaScript libraries.

== Shortcode ==
[rcvda_suspensions_exclusions]                   — the Tees Valley dashboard, live
[rcvda_suspensions_exclusions source="bundled"]  — self-contained from the bundled copy
[rcvda_suspensions_exclusions ref="v0.1.0"]      — pin live data to a specific git ref
[rcvda_suspensions_exclusions title="none"]      — suppress the masthead heading

== Changelog ==

= 0.1.0 =
Initial release. KPI tiles, inline-SVG charts (suspension rate, permanent-exclusion rate, % suspended
at least once, trend, by phase, reason families, sex, FSM, SEN, days of learning lost) and a GSS-keyed
suspension-rate choropleth, read live from rcvda/tees-valley-suspensions-exclusions with a bundled
fallback. Borough identity colours from rcvda-core tokens; Analysis-Function palette for non-identity
series; single-hue AF grey sequential for the choropleth fill. Redcar & Cleveland spotlit by default.
