# A02 — Code Architecture
Date: 2026-12-30. Static source audit, documentation only.
Evidence: main tree, index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817, AGENTS.md, PROJECT_STATUS.md, REFERENCE_ARCHITECTURE.md, RELEASE_VALIDATION.md.

## Observations
- Static multi-page architecture; root index.html is 93,887 bytes in tree metadata, with 11 inline script blocks (including community scrolling), four inline style blocks, and two deferred renderer scripts. Main CSS block is about 36.9k characters. Main configuration script is about 17k characters.
- Separate IIFEs already isolate navigation, lab selection, candle/structure generators, sizing, simulation, chart challenge and progression. Sizing and simulation contain identifiable computational functions. Renderer files are separate. These are useful boundaries; no framework migration justified.
- Tree contains no dedicated test directory, package manifest or CI workflow. Historical regression results are documented, but this inspection cannot establish a reproducible checked-in test harness.
- Root also contains terminal.html and market pages; excluded from implementation scope.
- Existing release policy is feature freeze, verified defects only. Existing release validation explicitly leaves browser UAT pending.

## Findings
| ID | Severity | Evidence | Recommendation |
| --- | --- | --- | --- |
| ARCH-01 | Medium | index.html combines markup, large CSS, configuration and eleven inline scripts | Gradually extract only stable, independently testable functions when a verified maintenance need arises; preserve script ordering and visual output. No wholesale rewrite. |
| ARCH-02 | Medium | No dedicated test harness or CI visible in tree; historical assertions documented separately | Check in dependency-free deterministic regression fixtures and a documented repeatable command before changing engines. |
| ARCH-03 | Low | Aggregate and module progression use separate local persistence; PROJECT_STATUS and RELEASE_VALIDATION explicitly document non-atomic multi-tab writes | Reproduce lost-update behavior first; if confirmed, design backward-compatible state handling. Preserve storage keys and existing user progress. |
| ARCH-04 | Low | RELEASE_VALIDATION documents ten inline scripts at older checkpoint; current source contains eleven | Refresh validation against current exact revision rather than treating historical passes as current evidence. |

No critical architectural defect established. Static architecture remains appropriate for this product. Findings are maintainability risks, not confirmed runtime failures (except previously documented limitations, not independently reproduced).

## Acceptance gates
- Record exact source revision and deterministic fixtures for sizing, simulation, generators, scoring and persistence.
- Preserve approved curriculum, prices, UI, storage compatibility and renderer behavior.
- Verify browser navigation, all six labs, reload and unavailable-storage behavior; compare visual and performance baseline.
- No new runtime dependencies or broad refactor; no changes to Terminal or other repositories.
- Current audit performed source inspection only; no execution, browser tests, deployment or code modifications.

## Next
A03 Security & Privacy. Update project checkpoint separately. All findings remain proposals pending owner review.
