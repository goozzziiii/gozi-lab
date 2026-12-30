# A04 — Performance Intelligence
Date: 2026-12-30. Static source audit.
Evidence: index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817; hero-scene.js 43bd849777651b3b548cf38e3862e39653ee7356; hero-webgl.js e6c99db816b7e398d0b647dbef820e6de5556330; repository tree and prior release validation.

## Existing strengths
Both renderers cap scheduling at 24 FPS mobile/low-memory and 30 FPS otherwise; these are source targets, not measurements. DPR capped at 1/1.25, WebGL further limits pixel budget. IntersectionObserver and visibilitychange suspend renderer frames; demand-driven settling, shared geometries, no shadows/postprocessing, WebGL cleanup/context-loss Canvas fallback. Reduced-motion handling exists. This resolves the corresponding A01 candidate for renderer suspension at source level; runtime verification remains open.

## Findings
| ID | Severity | Evidence | Recommendation |
| --- | --- | --- | --- |
| PERF-01 | Medium | hero-webgl.js imports Three.js immediately after deferred script execution, before checking device suitability or visibility; final hero art opacity is 0.05 | Benchmark Canvas-only against WebGL on low-end mobile; defer optional enhancement or retain Canvas where visually equivalent. Preserve approved visual appearance. |
| PERF-02 | Medium | CSS pct-float animation runs infinitely at 9s with will-change:transform and 2.5/3x scale; no explicit visibility-based CSS pause in inspected rule | Measure compositor/GPU cost, suspend CSS animation offscreen if benefit demonstrated. Existing renderer frame suspension does not itself stop CSS animation. Reduced-motion rule already disables it. |
| PERF-03 | Low | External Allura stylesheet in head, no preconnect token; 93.9 KB HTML with inline CSS/JS | Measure critical request chain and font impact; consider licensed local font or connection optimization only if measured benefit. Do not split assets blindly. |
| PERF-04 | Low | Monte Carlo loops 500 paths x up to 500 trades synchronously | Profile worst-case input on low-end device; chunk or offload only if long tasks observed. Preserve deterministic outputs. |

## Cross-audit correction
A01 observed Pause Motion and Reset View markup. Current CSS explicitly hides .hero .wave-control, and reset has tabindex=-1. Do not describe these as verified visible/operable controls. A09 should verify accessibility and whether intentional temporary floating-background policy still applies.

## Measurement gates (proposed, not achieved)
- Test mobile and desktop, cold/warm cache, comparable throttling; record LCP <=2.5s, INP <=200ms, CLS <=0.1 as field p75 targets, lab proxies separately.
- Capture network bytes, main-thread long tasks, memory and frame timing; compare Canvas/WebGL and visible/offscreen/hidden states. No arbitrary FPS claims.
- Test reduced motion, CDN failure, WebGL context loss, low-memory device and maximum Monte Carlo input.
- Preserve visuals, layout, fonts, content, math and functionality; no new runtime dependency.
- No actual browser benchmark, Lighthouse, GPU/RAM measurement or network transfer measurement executed. No application changes, merge or intentional deployment.

Next: A05 Infrastructure.
