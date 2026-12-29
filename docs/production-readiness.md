# Ugen production-readiness review

Reviewed against repository baseline `35275dc` plus the local Christmas-removal change, on 29 December 2026. Production URL: https://ugen-six.vercel.app/.

## Decision

Do not treat this as approval for unrestricted production traffic yet. The app has a working deployment and useful safeguards, but the live weather endpoint is failing, shared API response caching needs attention, hosting abuse controls are unverified, and production capacity has not been measured. A small public beta should follow verification of the traffic and cost controls below.

The Christmas scene, its date helper and settings toggle have been removed from the application in commit `02ff3bd`. Vercel reported that deployment completed, and production now serves offline shell version 17. A live browser check confirmed no decoration or settings toggle on the homepage and More page, even with a December date and the old preference enabled. Existing offline installations must reconnect to receive the new shell. Calendar holidays and dated event listings remain available.

## Live observations

These are a few ordinary read-only requests, not a penetration test or a load test. Raw smoke-check results are saved locally in `output/production-review/deployed-smoke.json`.

| Check | Observation |
| --- | --- |
| Homepage | HTTP 200; title identifies Ugen; HTTPS and HSTS present |
| Browser headers | `nosniff`, restricted referrer policy, denied framing, permissions policy and a limited CSP present; no `X-Powered-By` |
| News | HTTP 200; 110 articles, no unavailable publishers in this sample; CDN `MISS` on both checks |
| EUR rates | HTTP 200; rate date 28 December 2026; CDN `MISS` |
| Copenhagen weather | HTTP 503 on both initial checks and again after deployment: `Forecast unavailable` |
| DMI directly | HTTP 200 and current forecast values available from this machine; this does not explain the hosted failure |
| Offers, query `milk` | HTTP 200; four offers; all eight store sources processed, including valid empty results |
| January market events | HTTP 200; two entries in the requested date range |
| Service worker | Initially `ugen-shell-v16`; confirmed live as `ugen-shell-v17` after removal |
| Dependency advisory audit | `npm audit --json` reports zero known vulnerabilities across installed dependencies; this is not proof of application security |

## Launch gates

| Priority | Work required | Evidence needed before calling it done |
| --- | --- | --- |
| Before broad launch | Enforce request limits for public `/api/` endpoints, especially offers, news images and live journeys | Hosting firewall rules are published with a blocking/rate-limit action; normal browsing works and excessive controlled requests receive 429 |
| Before broad launch | Add deliberate shared response caching for public news, rates, weather, event and offer responses | Repeat deployed requests show CDN hits with correct query separation and acceptable freshness; failures are not cached as successful data |
| Before broad launch | Diagnose hosted weather failure | Inspect sanitised provider status, timeout and validation reasons in Vercel logs; demonstrate a current forecast from the deployed URL |
| Before broad launch | Configure monitoring, cost controls and account access | Verified uptime/error alerts, function and bandwidth usage alerts, provider quota monitoring, budget action where supported, and GitHub/hosting two-factor authentication |
| Before broad launch | Measure the deployed traffic budget in staging | Document tested concurrency, p95 response latency, error rate, function usage and provider request volume; test cold and warm caches plus provider outages |
| Hardening | Extend the current CSP deliberately | Test a script-source policy against Next hydration, inline styles, publisher images and offline mode before enforcing it |
| Hardening | Bound every upstream response while streaming | RSS currently checks its 2 MB limit after `arrayBuffer()` has downloaded the body; provider JSON uses unbounded `response.json()`. Add streaming limits and oversize-response tests |

The repository does not implement a per-client rate limiter. No Vercel account connection or dashboard configuration was available in this review, so the public URL and its headers cannot establish whether WAF rules, two-factor authentication, spending controls or alerting are enabled.

Vercel's rate-limit template initially logs requests; logging alone does not enforce a limit. Rules also have regional counting behaviour, so they are not a global spending cap. Tune limits against actual page and image traffic, shared-IP visitors and false positives. Do not rely on an in-memory application counter as a distributed limit. [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).

Browser `max-age` and Next's upstream fetch cache are not substitutes for shared API response caching. The public API routes inspected here do not specify a shared-cache TTL. Choose CDN TTLs per data source and verify cache hits after deployment. Keep user-specific journey queries out of public shared caching. [Vercel cache-control guidance](https://vercel.com/docs/caching/cache-control-headers).

A spending notification does not itself stop serving traffic. Where supported, explicitly configure the budget's pause action, accepting that this makes the site unavailable once it triggers. [Vercel Spend Management](https://vercel.com/docs/spend-management).

The current CSP only restricts framing, base URLs and objects; it does not restrict scripts. A stricter policy needs a measured rollout. Nonce-based policies affect Next rendering and CDN caching, so avoid copying one into production without checking those trade-offs. [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy).

## Traffic characteristics to test

- An uncached news refresh can request seven publisher feeds. Image discovery is a separate endpoint, requested lazily per article.
- An uncached offer search checks eight stores in batches of three. Many distinct query strings can defeat normal cache reuse; application input-length validation is not rate limiting.
- Live journey search can make two location lookups plus a trip request, with no-store fetching. Protect provider keys and quotas, and do not log full credential-bearing URLs.
- Rates and weather can retry once when cached provider data is unusable. Timeouts bound waiting, but do not prevent repeated incoming requests from consuming resources.
- The homepage renders per request to keep the current Danish date correct. The service worker precaches eleven page routes per installation. The subsequent branding update also caches 41 first-party logos, approximately 212 KiB, in bounded batches; these do not add third-party logo-service calls. Include new-visitor installs and shared week links in traffic measurements.

Use a staging deployment and stubbed or explicitly permitted upstream traffic for load tests. Increase concurrency gradually and test cache misses, provider timeouts and invalid input separately. There is no defensible user-capacity estimate from the local build or this small live smoke check.

## Existing safeguards

The app validates API inputs, restricts article metadata requests to publisher hosts, bounds several public-page readers, uses upstream timeouts, escapes displayed text through React and has offline/error fallbacks. Planner data, preferences and favourites are stored in the user's browser; the current app has no user-account or payment flow. Review the [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist) alongside these project-specific gates.

## Release verification

Local verification after removal: production build and lint passed, all 35 unit tests passed, and all 22 browser tests passed. This includes the removal regression with an old enabled preference, offline navigation and axe accessibility checks.

The deployed removal was also checked in a browser with API requests stubbed to avoid additional provider traffic. The homepage and More page returned 200 and contained no Christmas scene or toggle. A separate real weather request still returned 503. Recheck providers after each release and retain a known working commit for rollback.
