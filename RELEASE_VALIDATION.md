# Pure Chart Trader — Release candidate validation

Status: SOURCE VALIDATED / BROWSER UAT PENDING

Candidate HTML: 3ab20b0154611032eec3b3792540aad0108e50df (blob SHA; preview uses owner polish commit d29e891).

- 1,011 static/numerical assertions passed: 500 sizing cases, 500 deterministic Monte Carlo cases, unique IDs, internal anchors, owner text removal, price and storage key checks.
- 2700 procedural generator answer-presence checks passed (not independent answer-key validation).
- 10 landing inline scripts, two renderer files and one editor script parsed successfully.
- articles.json parses as empty array; no fabricated publication.
- Prior iteration mathematical and scoring checks remain documented in PROJECT_STATUS.md.
- Source inspection only for renderer fallback and responsive/accessibility rules; no measured FPS, actual browser viewport or context-loss test.
- External CTA destinations, checkout, runtime storage persistence, keyboard interaction, deployment and cross-browser behavior remain unverified.
- Known limitations: local-only progression, non-atomic multi-tab writes, simplified IID simulation and exact-stop sizing assumptions.

No new feature or redesign. No production sign-off until manual/browser UAT completes.

## Manual release gates

- Desktop and mobile hero, menu, Academy and Journal layout; no horizontal overflow.
- Checkout and community links resolve to intended destinations; closed course remains closed.
- Journal empty state and real publication reading when content exists.
- All six Playground modules, scoring once per question, XP/rank after reload and unavailable storage fallback.
- Keyboard navigation, focus, dialog dismissal and reduced motion.
- WebGL success, blocked CDN/context loss Canvas fallback, hidden tab and scroll performance.
- Confirm deployed revision on GitHub Pages.
