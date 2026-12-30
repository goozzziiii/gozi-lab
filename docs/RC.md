# GOZI Lab · engineering candidate
Local implementation/gozi-rc from main f0d9f1e. Audit 05f4fec restored as documentation. No push, release, paid integration or external deployment. Automatic previews and live branch mapping remain unknown. See [owner acceptance](acceptance.md) before promotion.

## Reproduce
Run from repository root with Node 24, Python 3.12, Python Playwright and system Chromium at /usr/bin/chromium. Use an isolated local environment with synthetic data. Browser fixtures serve the working directory on loopback. Capture screenshots in a disposable checkout to avoid changing the evidence.

    node tests/math.js
    PYTHONPATH=. python tests/checkout.py
    python tests/browser.py after
    python tests/edge.py
    PYTHONPATH=. python tests/mock_browser.py
    git diff --check f0d9f1e
    git log --reverse --oneline f0d9f1e..HEAD

All passed locally. The initial sandbox denied sockets. Authorized loopback runs succeeded. An expanded reload test timed out at 3500 ms, then passed with a separate 30 s navigation timeout. The original navigation timeout was too short for this run. No production latency inference.

## Browser evidence
Before screenshots used f0d9f1e and the P0 script. After images use the same fixture of Bronze, 250 XP and 25 correct. Chromium with 850 px height, reduced motion, blocked external resources and fallback fonts. No horizontal page overflow or uncaught page errors observed. Times are single initial DOMContentLoaded end measurements in ms on a shared machine.

| Width | Before | After | ms |
|---|---|---|---|
|1440|[image](../evidence/before-1440.jpg)|[image](../evidence/after-1440.jpg)|2616|
|768|[image](../evidence/before-768.jpg)|[image](../evidence/after-768.jpg)|2230|
|390|[image](../evidence/before-390.jpg)|[image](../evidence/after-390.jpg)|1370|
|360|[image](../evidence/before-360.jpg)|[image](../evidence/after-360.jpg)|1221|

Three exercises scored once each, aggregate reached 28 attempts, module counts persisted on reload. Keyboard split example, both RR directions, edit invalidation, focus after answering, corrupt progress preservation, malformed and failed journal feeds covered. Mock checkout tested separately at 360. Gzip level 9 sum of index and first-party hero scripts plus new games and quant scripts grew from 30,656 to 33,073 bytes. Excludes CDN, images and transport overhead. Three import gated by motion, data saver, low memory and visibility. No live WebGL, Core Web Vitals, battery, AT, cross-browser, real handset or sustained Monte Carlo profiling claims.

## Academic and numerical review
Independent rule code compared seeds 0–2999 at each level of each game. All 27,000 matched. Price cases test valid OHLC, prior two-bar bounds, wick-only events and close confirmation. Structure uses given pivots, strict comparisons, mixed trends, last close invalidation and continuation. Trade decisions apply direction before budget before net payoff. These are defined exercises with synthetic observations, no future outcomes or profitability claims. Basic trade decisions only exercise reward and intermediate adds direction. No learner efficacy study or external academic endorsement. Reproduce with require('./games')(moduleId,level,seed) using candle, structure or challenge.

Fixed arithmetic checks include 105 shares at 1200, 2 old for 3 new split gives 157 whole plus half at theoretical 800. Reverse 3 to 2 gives 70 at 1800. Rights at 600 give (2400+1800)/5 = 840. Free issues give 2400/5 = 480. Dividend 80 less 10% gives 7560 net. Warrant premium 3150 plus exercise 94500 and fee 200 divided by 157.5 gives break-even. Buying 95 at 600 plus fee 200 gives 183200/200 = 916 average. Tests also cover invalid quantities, cash and risk sizing examples, all-win and all-loss compounding. Confirm actual issuer rounding, tax, tick size and slippage independently. No historical engine added.

## Boundaries and residual findings
- ARCH-03/FUNC-03 share a single v1 aggregate write with embedded module history. Legacy module key retained. Web Locks serialize cooperating tabs. Old clients and browsers without locks can still race. Pre-module XP is unattributed. Corrupt storage falls back in session.
- SEC-04/FUNC-04 share the journal validation and fixtures. PDF URLs require HTTPS. CSP is report-only with inline warnings expected. Hosting must honor headers. Legacy worker retires its named cache on update. Editor access control, hosted headers, CI rules and prior installations unverified.
- PERF-02/A11Y-01 share motion controls. Chart labels and final path values help readers, full path tables and formal WCAG review remain open.
- FUNC-01/BIZ-02 use enrollment status. All real courses unavailable. No lead tracking added. Existing curriculum retained. Review unsupported marketing language. No article URLs generated for empty catalog. JS still renders courses. Search Console and metadata delivery pending. Homepage and both Terminal origins returned HTTP 200 and expected titles during checks.
- Launch the mock with python staging/checkout.py at http://127.0.0.1:8765/ only. Use its ephemeral local admin token privately. One demo order per page key, 900 s expiry, mock reference TEST-001. Check amount manually before confirming. Serial in-memory state disappears on restart. Invoice possession authorizes reading synthetic status. Tests reject real batches, bad amounts, overbooking, stale reservations, reference reuse and unauthorized confirmation. Enrollment is a simulated seat record. No student accounts, database, real QR, merchant verification, persistent audit trail or production credentials. Never publish this mock or supply personal information.

## Rollback
Local rehearsal exported git archive f0d9f1e to a separate directory and verified all 22 blob hashes. No live change made. Before release retain the actual deployed artifact, origin settings and storage fixtures. On regression suspend enrollment and restore the approved static artifact atomically including scripts, headers and worker. Purge only changed asset URLs. Verify landing, Terminal, closed CTAs, RR and rank after reload. Preserve localStorage. Older code reads aggregate fields but would resume stale separate module counts. Before allowing legacy play copy validated embedded modules to the legacy key with a backup and test both versions, or hold progression read-only until fixed. Do not restore unsafe cache behavior without review. Stop the mock to discard synthetic reservations.
