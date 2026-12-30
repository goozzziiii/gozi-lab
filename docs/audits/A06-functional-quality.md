# A06 — Functional Quality
Date: 2026-12-30. Static source review, index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817.
Scope: Academy, Journal, navigation, six Playground modules, local progression. No browser execution.

## Strengths
Three Academy levels; Journal filtering/search/reader; six implemented labs. Three assessment modules guard repeated answers and disable choices after submission. Sizing and Monte Carlo invalidate stale results on input. Progression validates stored state and supports session fallback. Eight rank tiers. No backend required.

## Findings
| ID | Severity | Evidence | Recommendation |
| --- | --- | --- | --- |
| FUNC-01 | Medium | Academy config includes status CLOSED for levels 1 and 3, but render branches on l.closed; only level 1 has closed:true. Level 3 therefore receives Info batch CTA despite CLOSED status | Use one authoritative status model, confirm intended closed/coming-soon CTA semantics with owner; preserve prices/curriculum. Info batch is not proof of open enrollment. |
| FUNC-02 | Medium | Risk/reward form only listens for submit, unlike sizing and probability which invalidate on input | Invalidate output on edit; test long/short, invalid and empty inputs, stale results. |
| FUNC-03 | Low | Aggregate and module XP persisted separately, wrapper invokes aggregate then module write | Reconcile consistency under storage failures and multiple tabs; overlaps ARCH-03, count as linked finding rather than separate remediation. Historical aggregate XP cannot be attributed to modules. |
| FUNC-04 | Low | Journal catalog starts empty; fetch/render depends on field types; malformed date may fail sort | Add empty, valid, malformed and network-failure fixtures; overlaps SEC-04. Empty catalog is intentional, not defect. |

## Acceptance matrix
Academy: closed/coming-soon status, curriculum expansion, intended CTA and destinations.
Journal: empty, valid, malformed, network failure, search/filter combination, reader close and PDF link.
Playground: all six modules, mode switches, duplicate answer guards, next question, correct/incorrect scoring, invalid numeric input, stale result handling.
Progression: thresholds, streak reset, reload, unavailable/corrupt storage, multi-tab behavior, historical compatibility.
Navigation: mobile menu, Escape, outside click, community scroll cancellation and canonical Terminal link (INF-04).
No actual browser test or external link verification performed. No new regression execution. No critical functional failure established. Source-level inconsistencies FUNC-01/02 are actionable but intended Academy CTA semantics need owner confirmation. No application changes or deployment.
Next A07 Quantitative Accuracy.
