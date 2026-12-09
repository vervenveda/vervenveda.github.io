# VNV-HM01C.1 — Post-merge overlay transition verification

Baseline b99a62ceced9283aef98654d1e59e606a1b4c6ba. PR 67 merged at 9ae5e03ae49ab425073db0063546fa99fcb7eb90; subsequent registry publication commits preserved. Main browser acceptance still reports stacking false and closeReachable true (run 48434178388). The native overlay uses transition:.2s, which applies to z-index as well as opacity/visibility. This provides a source-grounded explanation for an intermediate z-index during opening, not a measured proof yet.

Limit transition properties to opacity and visibility, leaving z-index instantaneous. Keep prior open-overlay z-index, ticker, drawer transform, twelve principal folders, all destinations, translator engine and learner storage unchanged. Browser fixture now asserts the layer order immediately on open, during translation and after the transition, reports all computed layer values in its posted receipt, and retains close hit testing. No assertions weakened. Local full-browser replay unavailable; CI evidence required. Academy legacy-origin continuity remains a separate HOLD.

