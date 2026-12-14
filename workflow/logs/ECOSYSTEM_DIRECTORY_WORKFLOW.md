# VNV Ecosystem Directory — Cumulative Workflow Ledger

- Repository: vervenveda/vervenveda.github.io
- Opened: 2026-12-08 · America/New_York
- Scope: VNV-ED series and related ProReSources navigation reconciliation
- Record policy: append one dated entry for every increment, including source commit, PR, verification evidence, owner decisions, remaining limitations and next increment. Never mark runtime checks PASS from static evidence.

## Governing decisions

- Preserve current dedicated application landing pages, operational workspaces, protected studios, recovery paths and shared engines.
- One canonical dedicated landing per application or suite; retire only verified redundant implementations after tracing references, preserving unique functionality and visual verification.
- Master ecosystem directory is authoritative for principal public ecosystem discovery; repository registries remain responsible for detailed application routes.
- Preserve public access boundaries; do not publish internal/private surfaces, alter STOS migration state, storage or identity.
- Approved layouts and sticky-header-aware section anchors must be preserved.

## Progress index

| Increment | State | Evidence |
|---|---|---|
| PRH-FA01A–D | Owner visually approved landing and anchor behavior | ProReSources PRs #70–73; separate repository |
| PRH-FA02A/A.1 | Read-only inventory and lineage inspection | 939 tree entries at inspected snapshot; no deletions |
| VNV-ED01 | Source audit complete | Master registry 198 entries, 185 public; professional branch 8 |
| VNV-ED01A/B | MERGED; static post-merge verification PASS | VNV PR #61 |
| VNV-ED01C | PROPOSAL RECORDED | Owner-directed four-category classification; runtime activation pending |
| VNV-ED01D | ENUMERATION PASS; BOUNDARY HOLD | 12,232 records; two boundary exceptions, four unmatched mentor entries |
| VNV-ED02A/B | PROPOSED | Hamburger/search and ticker/toolbar connectivity |
| VNV-ED03 | PROPOSED | Comprehensive cross-repository regression |

## 2026-12-08 · VNV-ED01A/B post-merge verification

### Objective and owner decision

Owner confirmed PR #61 merged and requested verification and a persistent repository workflow log.

### Scope and evidence

- [PR #61](https://github.com/vervenveda/vervenveda.github.io/pull/61)
- Merge commit: `9b1a48d7b99d249678e4cd30b2c2c70ae9ed2ae5`
- Main index blob: `aa951f9d71fc9eaf3c139a54cbfa42752a5d08bc`
- Main master registry blob: `20db490098bf50dbbf6c45231f8d344fa893534f`
- Original increment record: [VNV-ED01AB-20261208](../../docs/workflows/VNV-ED01AB-20261208.md)
- Registry blob differs from original PR commit receipt; verified current main content directly rather than assuming byte identity.

### Work performed and verification

| Check | Result |
|---|---|
| GitHub PR merged | PASS |
| Declared/actual entry count | PASS: 208/208 |
| Public visibility filter | 195 entries |
| Professional branch / homepage fallback | PASS: 18/18 |
| Professional title, URL and description parity | PASS: all 18 |
| Unique master IDs and URLs | PASS |
| ProReSources canonical path and URL | PASS: index.html, https://vervenveda.github.io/proresource_hub.github.io/ |
| Old ProReSources_updated_index.html string in VNV index | PASS: 0 |
| Original increment log on main | PASS |
| Full CI / live HTTP / browser rendering | NOT RUN in this session |
| Catalog shards independent enumeration | NOT RUN |
| Local ProReSources registry reconciliation | HOLD for later increment |

### Boundaries and rollback

Documentation-only ledger addition; no application, registry, public catalog or shared engine change in this increment. If needed, revert the ledger PR; do not revert the approved navigation without separate owner review.

### Next work

VNV-ED01C: determine cross-category relationships without duplicate IDs or URLs. VNV-ED01D: independently verify catalog shards, counts, route lineage and public eligibility. Inspect live directory and workflows before claiming runtime certification.

## 2026-12-08 · VNV-ED01C/D

PR #62 merge verified: a79bcf4eb63415a30cc07d08b7202e7cf218d069.

## Snapshot
Master registry blob: 20db490098bf50dbbf6c45231f8d344fa893534f; 208 entries, 195 active public. Catalog A blob 6d8657b9b88edd6cfd25ed095e8c64bc77740bf5; B blob 35e7537172a274a145cfa4aa820ab98463ef3f3a. Both generated 2026-12-08T17:02:23Z.

## Verification
- Both catalog JSON documents parsed: 6,116 each, 12,232 total, 36 distinct repository labels, 12,232 distinct exact URLs. Counts and timestamps agree with master metadata.
- Normalized repository basename and trailing-directory index.html matching: 191/195 visible master entries represented, including 18/18 professional. This is path coverage, not live HTTP certification; repository basename matching may not disambiguate owners.
- Four unmatched mentor entries: mentor-zelle, mentor-archaemenes, mentor-eiren, mentor-hope. Review cross-account catalog discovery; preserve their active master entries.
- Two catalog records fail a static reproduction of the preflight path-boundary rules, one in Khaemenes_Academy.github.io and one in Khaemenes_High.github.io. Do not republish their paths here. Inspect generator/validator parity and regenerate only after review. Full Python preflight not executed.
- ProReSources: 155 records, including 116 templates and 39 other HTML surfaces. Includes alternative gateways, preview recovery and engine documents. Preserve underlying files; determine catalog eligibility individually.
- Cross-category proposal: 18 existing canonical IDs, no new application identities or URLs. All source IDs verified active/free-public/visible, primary category retained. See ecosystem/proposed-cross-category-relationships.json. This is a proposal, not runtime activation; protected studios retain existing gateway navigation.
- Local PLERA Search Gate and master PLERA Search Gate are different paths; equivalence not established.

## Next
Prioritize catalog boundary correction and mentor coverage investigation, then implement relationship rendering after policy review. No source files, catalog shards, master registry, access controls or applications changed. Full CI/browser/HTTP checks not run.

Detailed record: [VNV-ED01CD](../../docs/workflows/VNV-ED01CD-20261208.md). Relationship proposal: [canonical ID map](../../ecosystem/proposed-cross-category-relationships.json).

## Owner classification revision — 2026-12-08

Owner replaced the earlier cross-category proposal with four primary categories: Editorial (PROSE gateway/suite, Handwriting Lab, Writers Studio); Communication (333 Network, HOLLO, E=Ven Mail, KANSEE, Bazaar Art Live); Professional (PLERA Search family, SixBit Bun, KhaeZip, FleaPit); Education (remaining scoped professional applications: Evidence Studio, Lab Resource Cloud, Atlas, calculator, OHMIC gateway/studio, Empire Systems Lab, Harmony's Haven, DailySpark, KhaeClean). 25 existing IDs checked, each assigned once. ProReSources umbrella gateway and unrelated existing categories/333 infrastructure retained. Template Library remains reachable through PROSE; standalone identity not verified. PLERA local route remains distinct pending lineage review. Supersedes the initial 18-ID relationship proposal. No live registry or rendering changes; new Editorial category support, fallback and catalog classification synchronization require subsequent implementation and tests.

## 2026-12-08 · VNV-ED01C.1

PR #63 merged (3f6fa8502671746c369681840d91df4427a48fce). Implemented owner classification for 25 IDs; two OHMIC entries retained as internal, directoryVisible=false. Added Editorial to directory, hamburger and catalog filter; updated affected fallback groups and scoped catalog runtime overrides. Generator honors registered internal exclusions and explicit page categories. Master 208 records, 193 active public; no application files deleted. Catalog shards not regenerated; browser filter applies exclusions to current shards. This is discovery suppression, not access control. Aranaea Diagnostics remains pending verified entry point. Full CI, browser, HTTP and catalog boundary checks not run. Local ProTools cleanup is a separate PR.

## 2026-12-08 · VNV-ED01C.2 / ED01D.1

VNV #64 merged d216e9a14247a05aa7503f8c1dcdbe43746964bd; ProReSources #74 merged 8a25b5cd58b9ddc197e9fd114b43a65978a4f7f3. Current master: 208 entries, 193 active public, four Editorial identities; both OHMIC entries internal and invisible. ProReSources root has zero OHMIC route strings. Automated catalog sync already reduced catalog to 12,227 records (generation 2026-12-08T17:22:34Z), zero OHMIC records. Two remaining path-boundary exceptions use an offline directory segment. Generator now delegates path boundary to existing preflight safe_path before other exclusions; workflow runs regression fixtures before sync and complete preflight before publishing generated registries. No source applications deleted or modified. Catalog shards not manually edited; next automatic sync must verify regenerated counts. Regression execution, full preflight, browser checks and fallback Education parity remain pending (86 fallback vs 87 visible master records; investigate unmapped type). Four cross-account mentor catalog gaps remain pending. Aranaea route still unverified.

## 2026-12-14 · VNV-FA03A through FA03H

[Final audit and component guide](../audits/2026-12-14-vnv-fa03h-gateway.md) · [Refreshed navigation report](../../ecosystem/NAVIGATION_AUDIT.md)

| Increment | Merged PR | Commit | Recorded outcome |
|---|---|---|---|
| A–B | [#87](https://github.com/vervenveda/vervenveda.github.io/pull/87) | d888ecb | Aligned category filters and restored the World & Diplomacy chooser. |
| C.1 | [#88](https://github.com/vervenveda/vervenveda.github.io/pull/88) | 68e8ea4 | Included five mentor gateways and deduplicated search. |
| D | [#89](https://github.com/vervenveda/vervenveda.github.io/pull/89) | 8afcdba | Enabled navigation beyond 120 matches and direct page selection. |
| E | [#90](https://github.com/vervenveda/vervenveda.github.io/pull/90) | 5316ade | Synchronized preview text, motion preferences and playback. |
| F | [#91](https://github.com/vervenveda/vervenveda.github.io/pull/91) | a79c8d3 | Synchronized ticker student links and discarded late tool responses. |
| G | [#92](https://github.com/vervenveda/vervenveda.github.io/pull/92) | a81d6e9 | Added validated public index recovery and a limited searchable fallback. |
| G.1 | [#93](https://github.com/vervenveda/vervenveda.github.io/pull/93) | acc5991 | Aligned eight legacy destinations and added Scholar Entry alongside the campus. |
| H | Documentation review | 90b8360 | Verified refreshed data, documented component ownership and recorded outstanding checks. |

The owner requested preservation of CSS and shared layouts. FA03H changes documentation only. All 17 reported checks for #93 passed, including the previously failing continuity validation. Local verification passed 90 tests and directory preflight. No storage migration occurred. The network-wide link findings, fallback differences and 20 remaining legacy routes are separate follow-up work. Start with the Associates-Level link inventory.
