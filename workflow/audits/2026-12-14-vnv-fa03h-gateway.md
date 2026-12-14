# Verve N Veda gateway · FA03H

December 14, 2026 · [Reviewed homepage](https://github.com/vervenveda/vervenveda.github.io/blob/acc59910b130b9cb2b4452cf126ec37a1a3b7b4a/index.html) · [Catalog refresh and navigation report](https://github.com/vervenveda/vervenveda.github.io/tree/90b8360f0a6592e7ab72998dc83563e841e05858/ecosystem)

## Core components

Keep the approved gateway CSS intact. Use the existing component that owns each function. Check for an existing instance before adding one to a landing page.

| Surface | Reference | Acceptance check |
|---|---|---|
| 333 Network | Native networkTicker in index.html | Appears first. Pausing it leaves the automatic ticker running. |
| Page links | [Automatic ticker](../../assets/vnv-ticker-autopopulate.js) | One strip between the native ticker and header. Student links follow the active learner or family fallback. |
| Header and navigation | [Gateway](../../index.html) header and menuDrawer | One header, one embedded language selector and one hamburger. All 14 categories appear across 12 branches. Escape restores focus. |
| Translation | [Campus phrases](../../assets/khaemenes-campus-phrases.js), [interlingual core](../../assets/khaemenes-interlingual-core.js), [Linguistics loader](https://vervenveda.com/Khaemenes_Linguistics.github.io/assets/khaemenes-translator-loader.js) and [gateway language engine](../../assets/vnv-language.js) | Check new directory labels after filtering, slide rotation and language changes. Keep search queries and private data outside translation requests. |
| Lower left | [Class Tools](../../assets/vnv-class-tools-toolbar.js) with page configuration | Search, Learn, Study, Create, Calc and Guide on the gateway. Closing or changing the panel cancels stale results. |
| Lower right | [Ecosystem toolbar](../../assets/vnv-ecosystem-toolbar.js) | Profile, Search, Updates, Mentor, Support and Beta. Check that both toolbars have equal button dimensions. |
| Hero and access | Existing gateway hero, account links, support section and footer | Keep student, family and adult entrances distinct. Public access remains free. |

For Pre-K through Grade 3, follow the early-grade exception in the supplied core features guide. Use only the automatic ticker, an age-appropriate hero and the hamburger header without the translator. This audit covers the public gateway. It does not certify every downstream landing page.

## How to verify discovery

1. Compare the [master registry](../../ecosystem/master-ecosystem-directory.json) with its two listed catalog parts. Count active public entries separately from indexed HTML pages. Run the directory preflight before publishing a refresh.
2. Open World & Diplomacy. Its title should open the three-country panel. Use the category filter to reach the complete set of indexed pages. Confirm both Scholar Entry and the main Higher Learning campus remain available in Education.
3. Check that Archaemenes, Aurora, Eiren, Hope and Zelle appear once each in the AI Mentors folder and in search. In Education, navigate forward and back, jump to the last page, then change the filter and confirm pagination resets.
4. Pause a featured slide and open Preview. Check that its title, description, breadcrumbs and destination remain aligned. Reduced motion uses manual advancement.
5. Test live loading, a missing catalog part, unavailable master data and disabled browser storage separately. Only the public index is saved. The gateway must already be available, and linked pages can still need a connection. Test retry after connectivity returns.

## Verification record

All 17 reported PR #93 workflows succeeded. The refreshed registry and catalog passed preflight. The nine reviewed destinations match their registered URLs in the generated catalog. The local checks below passed with 36 Node tests, 54 Python tests and both continuity validators.

```sh
node --test tests/gateway-*.test.mjs tests/class-tools-public-read.test.mjs tests/academy-gateway-handoff.test.mjs
python3 -B -m unittest discover -s ecosystem/tests
python3 -B ecosystem/directory_preflight.py
node tools/validate-khaemenes-continuity.mjs
node tools/validate-khaemenes-student-workspace.mjs
```

| Inventory | Count |
|---|---:|
| Registry entries / active public entries | 209 / 194 |
| Generated page records / unique URLs | 12,225 / 12,225 |
| Generated repositories / public registry repositories | 36 / 41 |
| Searchable destinations including five supplemental mentor gateways | 12,230 |
| Built-in destinations when both registry and saved index are unavailable | 178 |

Prior browser checks covered the nine destination pages. Recovery was simulated. No fresh offline browser session or full HTTP crawl was performed for this closeout. No learner records were inspected or transferred.

## Follow-up

- The [network navigation audit](../../ecosystem/NAVIGATION_AUDIT.md) flagged 490 local references across 41 repositories. Start with the 399 in Associates-Level Higher Learning. Confirm source paths and redirects before editing. These are static findings and may include repeated references.
- Twenty older Academy links remain outside the reviewed route set. Review them individually. Changing a link cannot move records stored under a different origin.
- The fallback has four same-title links on a different host from the registry, covering three Academy health resources and Homeless Resource Hub. Fifteen non-root public entries have no exact URL match after accounting for those four. Check which ones should be included during a first visit without a saved index.
