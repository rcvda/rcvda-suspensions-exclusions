# Changelog — RCVDA Suspensions & Exclusions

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
