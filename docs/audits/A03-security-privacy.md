# A03 — Security & Privacy
Date: 2026-12-30. Static source inspection only.
Evidence: index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817; _headers 2d74e7653bd2a7896d280d747fc6353666db95a3; editor.html 669879034c3dc664d9576fc0157aa740c31fd877; service-worker.js 07778a16a3c85bdf2e126e0bf17ba86d10e038df; hero-webgl.js e6c99db816b7e398d0b647dbef820e6de5556330.

## Existing controls
_headers declares DENY framing, nosniff, strict-origin-when-cross-origin and disabled camera/microphone/geolocation. Live header delivery not verified. No innerHTML, outerHTML, insertAdjacentHTML, eval or document.write token found in inspected index source. Journal URL validation restricts protocols to HTTP/HTTPS. Editor exports local JSON and has no GitHub write capability in inspected source. Progress uses localStorage, not an authenticated leaderboard.

## Findings
| ID | Severity | Evidence | Recommendation |
| --- | --- | --- | --- |
| SEC-01 | Medium | No CSP in _headers; WebGL imports version-pinned Three.js 0.170.0 from jsDelivr; Google Fonts external stylesheet | Inventory origins; consider self-hosting verified licensed assets or integrity-controlled loading. Stage CSP report-only first, then enforce compatible policy. No dependency additions. |
| SEC-02 | Medium | service-worker.js caches any successful GET and deletes all caches except its own on activation | Restrict caching to explicit public same-origin resources; namespace cleanup; handle cache misses and write failures. Main index has no serviceWorker registration token, so active scope and impact are unverified. |
| SEC-03 | Low | Journal and editor PDF validators permit HTTP; source contains an HTTP Lynk checkout URL | Verify HTTPS destinations and restrict external publication/checkout URLs to HTTPS where supported. |
| SEC-04 | Low | Journal catalog filters title/date presence but does not enforce schema/types before sorting; editor directly assigns fetched JSON to posts | Validate array and field types, reject malformed entries safely; test malicious and malformed fixtures. No XSS exploit established. |
| SEC-05 | Low | Public editor.html remains directly accessible and explicitly local-only | Treat as public utility, not authenticated admin. Keep secrets out; consider noindex or moving to local workflow if owner wishes. No unauthorized publication capability established. |

## Privacy and release gates
Document local progression storage and third-party requests; verify actual privacy disclosures in legal audit. Do not claim local progress is tamper-proof. Inspect actual HTTP headers, HTTPS redirects, CSP violations, service worker registration/scope/cache behavior, external requests and Journal rendering in isolated browser tests. No active penetration testing, vulnerability database scan, secret-history scan, live header verification or runtime tests executed. No critical exploitable defect established by this limited review; this is not security certification. Terminal and other repositories excluded. No source changes or deployment.

Next: A04 Performance.
