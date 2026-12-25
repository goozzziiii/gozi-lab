# PCT — Reference Architecture / Phase II
Status: owner-approved direction; reference inspection pending. This is a research brief, not a claim about the sites' actual implementation.
## Reference roles
- https://linear.app/ — inspect typography hierarchy, spacing, navigation, surface contrast and restrained transitions.
- https://lusion.co/ — inspect camera composition, lighting, scroll sequencing and progressive enhancement.
- https://tympanus.net/codrops/ — identify documented techniques and verify licenses before reuse.
- Vela by LuxAlgo — inspect financial visual language, information hierarchy and compact controls; do not duplicate trading terminal features.
## Boundaries
Preserve Graphite #0b0d11, Champagne Gold #e5b86d, approved hero typography, Academy curriculum/prices, Journal and independent Playground. No other repository changes. Original implementation only; no proprietary code or unlicensed assets. No new runtime dependency without demonstrated benefit.
## Research protocol
For each reference record URL, viewport, observed behavior, evidence, implementation hypothesis, license constraints, mobile implications and a small reproducible experiment. Distinguish observation from hypothesis. Do not infer frameworks from appearance.
## Prototype sequence
1. Surface and typography specimen using existing tokens.
2. CSS micro-interaction specimen with keyboard and reduced-motion support.
3. Three.js camera/lighting specimen with synthetic data and Canvas fallback.
4. Scroll sequence specimen, no scroll hijacking.
5. Compare mobile and desktop, then integrate one approved component per commit.
## Acceptance
Prototype must be isolated from landing navigation and production assets. Preserve existing design until review. Check keyboard focus, 360px viewport, reduced motion, renderer cleanup, no layout overflow and actual browser performance before integration. Initial performance targets (not measurements): no new dependency for CSS experiments; no continuous animation offscreen; aim for 30 FPS on low-end mobile. Record failures honestly.
## Current blocker
Live reference inspection and existing hero browser UAT not yet completed. Do not claim technical reverse engineering or deployment verification until evidence exists.

## Expanded reference matrix — owner approved
- Ronald Capital (https://ronaldcapital.com/): primary editorial/brand reference. Public indexed content confirms thesis-first structure followed by investment approach and portfolio. Adapt the information hierarchy to education, not fund management; no implied AUM or investment claims.
- Linear (linear.app): primary interface system; Lusion: cinematic hero; Vela: financial visual language; Codrops: documented engineering techniques.
- Apple (https://www.apple.com/macbook-pro/): scroll narrative; Stripe (https://stripe.com/): modular product explanation; Bruno Simon (https://bruno-simon.com/): optional Playground interaction.
- These are design roles, not verified implementation details. Live visual/DevTools inspection pending. No additional reference required before the first specimen.
