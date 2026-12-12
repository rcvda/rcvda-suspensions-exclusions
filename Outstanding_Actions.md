# RCVDA Suspensions & Exclusions — Outstanding Actions

Plugin-level tracker for `rcvda-suspensions-exclusions` (per the Web Platform split convention: plugin
items live in the plugin's own repo, not the platform-wide tracker). Numbers are local to this file
(**N** prefix).

**Last updated:** 11 December 2026 — initial release (0.1.0).

## N1. Glossary terms — add suspensions/exclusions language to the canonical glossary

**Status:** OUTSTANDING (depends on Peter's approval + push).

The dashboard wires glossary terms from the shared `rcvda-glossary`. Only `fsm-ever` and
`persistent-absence` existed there; the suspensions/exclusions terms (suspension, permanent exclusion,
suspension rate, one-plus-suspension rate, persistent disruptive behaviour, EHC plan, SEN support,
free school meals) were drafted for addition. Apply them to `glossary.yml`, rebuild, and push per the
Glossary-Add-Terms routine; until then those terms fall back to the bundled glossary copy.

## N2. Rebind permanent-exclusion reasons (deferred)

**Status:** OUTSTANDING / deferred.

The reasons panel groups *suspension* reasons into three families. The DfE source also carries
permanent-exclusion reasons; a later pass could add a permanent-exclusion reasons view if the Task
Force wants it.

## N3. Termly / in-year view (deferred)

**Status:** OUTSTANDING / deferred.

`exc_termly_by_geography` carries an autumn/spring/summer split at LA level. A within-year termly view
could be added for the current partial year once the Task Force is using the dashboard.
