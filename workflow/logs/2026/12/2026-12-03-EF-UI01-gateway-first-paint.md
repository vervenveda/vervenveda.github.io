# EF-UI01 — Gateway first-paint stabilization (2026-12-03)

Owner reported transient hamburger and Ecosystem control near the upper center on refresh. Settled diagnostic: 33/33/43 px stack, translator center offset 0, one header/translator, no legacy rail, no bootstrap faults. Early trace: header at 160 ms, DOM ready 644 ms, load 1902 ms. These timings are not first-paint measurements. Exact flashing element identity remains unconfirmed.

Moved the three existing late CSS blocks into the document head, retaining identical contents and order. Extended opt-in control tracing and forensic probe v1.4.2. Added source regression and CI invocation. No new styling engine, loading mask, menu deletion, translator/provider changes or toolbar changes. Validate actual visual refresh behavior on deployed page, including slow loads; tests not yet executed in this session.
