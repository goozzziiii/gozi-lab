# GOZI — Selective UI/UX Polish
Date: 2026-12-30
Status: Preliminary audit; implementation deferred pending visual verification.
Target: https://gozii.my.id/ (main website, not Terminal).
Read-only reference: https://github.com/heydamir/unslop/tree/86c7e48a902b3ebab404a79489efdf16ae068773/skills/unslop

## Assessment
The existing editorial identity, numbered sections, atmospheric hero, headline "READ PRICE. Think in structure.", and product ecosystem are worth preserving. No structural case for a full redesign was identified. This assessment is based on the preceding content-level audit, not verified desktop/mobile screenshots or computed styles.

## Candidate refinements (maximum three)
| Area | Reported existing structure | Proposed after state | Priority |
| --- | --- | --- | --- |
| Hero CTA | Explore Academy, Read the Journal, Join Komunitas | Primary Academy, secondary Journal, tertiary community link; retain all actions | High if hierarchy is currently unclear |
| Playground | XP, accuracy, streak, rank, filters and modules | Compact grouped metrics, tabular numerals, 2x2 mobile metric grid if needed | Medium |
| Motion controls | Pause Motion and Reset View | Preserve controls and atmospheric visuals; ensure accessible labels, 44px touch targets, reduced-motion support and offscreen/background animation suspension where missing | High if verified |

These are conceptual before/after proposals, not confirmed defects or faithful screenshots. Do not change components that already satisfy the intended outcome. Do not replace clear text labels with ambiguous icons.

## Acceptance gates before implementation
- Inspect actual desktop and mobile renders (e.g. 1440, 768, 390 and 360 CSS px widths).
- Check CTA hierarchy, contrast, overflow, keyboard focus, touch targets and reduced-motion behavior.
- Inspect existing source and repository instructions; identify minimal changes only.
- Compare before/after screenshots and test navigation, Playground functionality and motion controls.
- Check performance regression using comparable conditions; preserve existing assets and lightweight architecture.
- Reject changes without demonstrable benefit.

## Boundaries
Preserve identity, typography, palette, atmospheric visuals, layout, content and functionality. No external skill installation, third-party scripts, new dependencies or paid services. Do not touch GOZI Terminal. No merge to main or intentional deployment without owner approval.

## Limitations and checkpoint
Desktop/mobile rendering, computed CSS, accessibility and runtime performance have not been verified. No implementation or regression testing has occurred. Owner initially approved selective implementation, then explicitly narrowed the current action to pushing the audit report while other audits proceed. This commit is documentation only, on a separate branch. Automatic branch-preview behavior has not been verified.
