# EF-TR03A / EF-TR03B — 2026-12-03

Reported baseline 58%; target at least 99% public translation coverage. No new live measurement.

- RC10 centralizes full sovereign loader activation, refreshes translation after resource initialization, waits before external completion, retains local fallback, and does not inject a new loader on offline-only pages.
- Gateway pins loader 1.1.2 and RC10; duplicate gateway handoff removed. Linguistics PR #53 must merge first for stale-core recovery and full-default behavior.
- Coverage retains its existing denominator and now separates eligible untranslated occurrences from untranslated occurrences without approved eligibility. No new remote eligibility or private capture is authorized.
- Added six regression fixtures: `node --test tests/ef-tr03-sovereign-bootstrap.test.mjs`. Execution pending. Dynamic script injection, provider timing, offline cache behavior and live coverage need browser verification.
- No CSS/layout, consent, provider ordering, storage, directory or learner record changes. Other repositories still require revision synchronization. Public markup remediation is the next step after diagnostics.
