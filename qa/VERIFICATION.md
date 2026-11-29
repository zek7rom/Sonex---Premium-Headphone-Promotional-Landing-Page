# SONEX verification

## Demo account and checkout update — November 29, 2026

Verified the local production build with TypeScript and Vite, **21 component tests across 5 files**, and **45 Playwright tests in installed Chrome**. All passed. The browser suite used port 4180 because the SaaS preview was already running on 4173; its server was left untouched. ESLint, dependency audit, and Lighthouse were not rerun for this update; the measurements below are the original baseline.

New coverage includes fictional sign-up acknowledgement and password-confirmation validation, sign-in persistence, password recovery/reset, checkout intent across sign-in, express-shipping totals, required order acknowledgement, success/decline/cancellation, duplicate-submit prevention, cancelling in-flight simulation on close, account-specific order history, corrupted stored records, and scoped demo-data reset.

Checkout layout and focus restoration passed at 320, 390, 768, and 1440px. Mobile account keyboard containment and Escape restoration passed. Existing page layout checks passed at all nine sizes from 320 to 1920px, alongside cart, gallery, navigation animation, sticky-header, FAQ, newsletter, and image-fallback regressions.

Visually inspected the final desktop checkout, account, mobile sign-in, and mobile checkout screenshots. New images are saved in the Git-ignored `qa/screenshots/` folder: `demo-checkout-desktop.png`, `demo-checkout-mobile.png`, `demo-signin-mobile.png`, `demo-account-desktop.png`, and `demo-order-confirmation.png`.

## Original baseline — November 21, 2026

Completed **November 21, 2026 (America/New_York)** against the then-current local production build.

## Checks actually run

| Check | Result |
| --- | --- |
| TypeScript | Passed through `npm run build` (`tsc -b`) |
| Production build | Passed; Vite 8.3.8 |
| ESLint | Passed |
| Vitest + React Testing Library | 14 tests passed across 3 files |
| Playwright / installed Chrome | 16 tests passed |
| Dependency audit | 0 vulnerabilities reported |

Browser layout checks passed at **320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920px**. Each verified document width, required image loading, and the absence of uncaught JavaScript errors, then saved a full-page screenshot.

Interaction coverage includes:

- Product color label, image, checked radio state, and added cart variant.
- Gallery arrow/Home/End keyboard handling in component tests.
- Variant-aware cart totals, increment/decrement, removal, zero-quantity removal, corrupt stored data, and persistence across page refresh.
- Native dialog semantics, Tab containment, Escape, and return of focus to the triggering purchase control.
- Accessible mobile navigation, correct anchor destinations, and closing the panel.
- FAQ expanded state and answer content.
- Invalid/valid newsletter submissions, with a clearly stated demonstration outcome.
- Reduced-motion settings and separate normal-motion entrance/reveal interactions.
- Runtime missing-image fallback with a descriptive accessible name.
- A 320px-wide cart that fits the viewport.
- Optional analytics absence, explicit refusal, acceptance, single script loading, and event blocking after withdrawal.

## Lighthouse measurements

Lighthouse **13.6.0**, local Vite production preview at loopback, installed Chrome headless. Optional GA4 was not configured. Final measurement timestamp: **2026-11-22T02:21:28.922Z**, corresponding to November 21 at 9:21 p.m. EST.

| Profile | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile, simulated throttling | **80** | **100** | **100** | **100** |
| Desktop | **100** | **100** | **100** | **100** |

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| First contentful paint | 0.8 s | 0.2 s |
| Largest contentful paint | 2.2 s | 0.5 s |
| Cumulative layout shift | 0 | 0 |
| Total blocking time | 770 ms | 50 ms |

**The mobile performance target of 90+ was not reached in this measured run.** Simulated CPU blocking remains the principal limitation. This result is reported as measured; desktop scores and the other mobile categories do not imply that mobile performance passed the target.

Measurement-driven fixes include explicit graphic roles, accessible bag naming, stronger review-label contrast, a preloaded local font, responsive product sources, a smaller Motion bundle (133.47 kB to 87.28 kB before gzip), and limiting Tailwind scans to application source.

Open [mobile Lighthouse report](lighthouse/mobile.html) or [desktop Lighthouse report](lighthouse/desktop.html). Raw reports and detailed findings are in the matching JSON files and [summary.json](lighthouse/summary.json).

These are laboratory results on this machine, not real-user metrics or guarantees about hosting performance. Chrome viewport emulation was used; Safari, Firefox, physical mobile hardware, and assistive-technology sessions were not measured. A Lighthouse accessibility score is not a substitute for a full manual accessibility audit.

## Visual review

Reviewed generated desktop, tablet, and mobile screenshots against the supplied AUDIX references. Corrected text/photo collision in the desktop hero, centered editorial section headings, refined the tablet crop and image edge, and verified visible heads/headphones in the mobile compositions.

Screenshots are saved locally in `qa/screenshots/` (Git-ignored). Useful previews:

- `audix-desktop-hero.png`
- `audix-1440.png`
- `audix-768.png`
- `audix-375.png`
- `audix-desktop-cart.png`
- `audix-mobile-cart.png`

## Delivery boundaries

All nine mandatory named images are provided as locally served, generated WebP assets, with responsive companions. No mandatory image files are missing. The product gallery has a full view and two honest detail crops; a separate side-profile product photograph is unavailable.

Demo checkout and fictional accounts run entirely in the browser. Real payments, authentication, contact delivery, social accounts, and a real returns service are not connected. Specifications, price, reviews, and policies are fictional and identified as demonstration content. The completed app is local; it has not been externally published.
