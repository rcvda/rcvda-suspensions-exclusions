# RCVDA Suspensions & Exclusions — Outstanding Actions

Plugin-level tracker for `rcvda-suspensions-exclusions` (per the Web Platform split convention: plugin
items live in the plugin's own repo, not the platform-wide tracker). Numbers are local to this file
(**N** prefix).

**Last updated:** 13 December 2026.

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
Force wants it.

## N3. Termly / in-year view (deferred)

**Status:** OUTSTANDING / deferred.

`exc_termly_by_geography` carries an autumn/spring/summer split at LA level. A within-year termly view
could be added for the current partial year once the Task Force is using the dashboard.
