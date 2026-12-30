# A09 — Accessibility
2026-12-30. Static review index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817. WCAG 2.2 AA target, not conformance certification.
Strengths: lang=id, skip-main/main tabindex, focus-visible styles, nav expanded/controls and Escape focus return, 44px hamburger, reduced-motion CSS, labeled forms, status feedback, native dialog, game SVG accessible labels.
## Findings
A11Y-01 Medium: .hero .wave-control display:none!important while .hero .art infinite 9s animation; reduced-motion support exists. Provide pause/stop or finite decorative motion; evaluate WCAG 2.2.2 applicability. Cross-reference PERF-02.
A11Y-02 Medium: Monte Carlo SVG label only describes 24 paths; summary statistics present but no equivalent path trend/data alternative. Add concise description and optional accessible data table; assess 1.1.1.
A11Y-03 Medium: game answer handlers disable all choices and next replaces choices without explicit focus management. Keyboard focus loss/new question announcement risk, not runtime reproduced. Test and manage focus/status; 2.4.3, 4.1.3.
A11Y-04 Low: custom community scroll prevents default anchor navigation, pushes hash and scrolls but does not explicitly focus destination; test keyboard/screen reader navigation.
A11Y-05 Low: repeated 'Mulai latihan' and 'Buka kalkulator' summaries lack module-specific accessible names; context may suffice, improve distinguishability.
## Acceptance
Keyboard-only all flows, screen reader NVDA/VoiceOver/TalkBack, contrast 4.5:1 normal text/3:1 large text and relevant nontext controls, reflow 320 CSS px, zoom 200%, focus not obscured, target size WCAG 2.5.8 minimum 24 CSS px subject to exceptions (44px preferred), reduced motion and pause, chart text equivalents, dialog focus return. New checkout and games must inherit gates. No measured contrast, browser, assistive technology or automated axe run. No conformance claim. No application changes. Next A10 SEO.
