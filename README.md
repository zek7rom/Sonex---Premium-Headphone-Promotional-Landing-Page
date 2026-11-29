# SONEX — Hear Every Detail

A complete responsive headphone concept built with React, TypeScript, Vite, Tailwind CSS, Motion for React, and Lucide. The primary visual direction comes from the supplied reference design: pale blue-gray editorial photography, bold black typography, asymmetric portraits, quiet feature cards, and a black purchase banner.

## Run locally

Use Node.js **22.12 or newer** (Node 24 recommended) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://127.0.0.1:5173).

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

The production website is emitted to `dist/`. No server or API keys are needed.

## What is implemented

- All main sections, in order: hero, brand story, six features, interactive product, lifestyle, specifications, sample reviews, and final purchase CTA; followed by newsletter, FAQ, and footer.
- Three finishes with matching generated photography, native keyboard-accessible radio controls, and an animated product gallery.
- A persistent, variant-aware cart with quantities, removal, totals, an empty state, screen-reader announcements, and a modal drawer.
- Simulated sign-in, sign-up, password recovery/reset, persistent fictional sessions, and an account view with demo order history and a scoped demo-data reset.
- Two-step checkout with sample delivery details, standard/express shipping, illustrative totals, success/decline/cancellation scenarios, and a fictional receipt. No payment provider is connected.
- Native modal semantics and inert backgrounds, explicit Tab/Shift+Tab containment, Escape handling, scroll locking, and focus restoration.
- Two-stage navigation matching the portfolio: the rounded hero bar scrolls away, then a full-width fixed bar fades in over 240 ms while sliding down over 550 ms. Scrolling back restores the original bar; inactive navigation is inert and hidden from assistive technology.
- Navigation clicks match the portfolio: a distance-based 500-1000 ms cubic ease-in-out animation, accurate header clearance, updated fragment URLs, and immediate interruption when the visitor scrolls or interacts. Explicit navigation stays animated even when native smooth scrolling is disabled.
- Accessible mobile navigation, independent FAQ accordions, and newsletter validation with a clear demonstration success state.
- Reduced-motion support, a skip link, visible focus rings, descriptive image alternatives, and labeled image-failure fallbacks.
- Locally hosted Inter, responsive WebP images, eager/preloaded hero photography, lazy below-the-fold images, code-split cart UI, title/description, Open Graph metadata, and an SVG favicon.

## Project structure

```text
src/
  assets/images/        generation manifest and final prompt set
  components/layout/    header, mobile menu, footer
  components/sections/  independently maintained landing-page sections
  components/ui/        gallery, controls, cart, dialogs, images, accordion
  context/              cart, fictional account, and demo order state
  data/                 variants, features, reviews, FAQ, navigation
  hooks/                product visibility analytics
  lib/                  consent-aware analytics and defensive storage
  styles/               global tokens and responsive editorial styling
  test/                 Vitest / React Testing Library tests
public/images/          ready-to-serve campaign photography and responsive sizes
e2e/                    Chrome browser interaction and viewport tests
scripts/                optional asset optimization and Lighthouse runner
qa/                     actual browser and Lighthouse results
```

Tailwind supplies utilities and breakpoints; named CSS components handle the more detailed editorial compositions. Change colors, font sizes, spacing, and responsive layout in `src/styles/global.css`.

## Photography and replacing assets

All **nine requested assets exist** in `public/images/`:

| File | Use |
| --- | --- |
| hero-model.webp | Pale blue-gray hero, eyes closed, raised arm |
| product-black.webp | Midnight Black product |
| product-silver.webp | Silver Gray, edited from the same product |
| product-cream.webp | Soft Cream, edited from the same product |
| lifestyle-woman.webp | Brand-story portrait |
| lifestyle-man.webp | Brand-story side-profile portrait |
| lifestyle-banner.webp | Dark lifestyle feature |
| headphone-detail.webp | Technical earcup close-up |
| headphone-cta.webp | Black purchase banner |

Seven campaign images were generated with the built-in image generation tool for this fictional brand. Both brand-story portraits are user-supplied: Neon Ring Headphones Portrait.png and Curly-Haired Man with Green-Ring Headphones.png. Their originals are preserved at src/assets/images/lifestyle-woman-source.png and src/assets/images/lifestyle-man-source.png. Unrelated real-world headphone products were not substituted. The final prompt set is in `src/assets/images/prompts.json`, and the source manifest is in `src/assets/images/manifest.json`. AI-generated photography can contain small material or geometry differences between separate shots.

Each asset has `-640.webp` and `-960.webp` companions; full images are 1536px wide. To replace one, preserve its filename and framing, replace the responsive companions too, and update image dimensions/alt text if its aspect ratio or content changes. The hero needs an empty left half so the model does not obscure copy. The full-size product images share the same camera angle and background.

There are no missing mandatory image files or placeholder product photos. Separate side-profile product photographs were not supplied: the gallery honestly uses **three views** (full view and CSS crops of the earcup and headband), rather than claiming an additional camera angle.

`scripts/prepare_assets.py <source-directory>` recreates optimized exports from the generation source filenames in its manifest. It requires Python and Pillow only for this optional asset workflow. Website setup and deployment do not require Python. Original source PNGs are not needed to run the site.

## Shopping bag

`CartContext` stores only variant IDs and quantities under `audix-cart-v1` in localStorage. Matching variants merge, different finishes remain separate, and quantities are capped at 99 per color. Corrupt data, invalid variants, and unavailable browser storage are handled safely.

Adding a product opens an SONEX-styled confirmation popup showing the selected finish, price, item count, and cart subtotal. View cart opens the bag drawer; Continue shopping, Escape, the close control, and clicking outside dismiss the popup without removing the item. Both the popup and bag provide a working **Check out** button.

The final Shop Now button focuses purchase controls when the bag is empty and opens the existing bag when items are present.

## Simulated account and checkout

The header account icon is available on desktop and mobile. Choose one of three supplied fictional identities (`alex@example.com`, `jordan@example.com`, or `sam@example.com`) to sign in or create a demo account. The password is a fixed, read-only sample and is never persisted. Sign-up checks the demonstration acknowledgement and supports a mismatched-password validation example. Password recovery/reset previews never send email or change credentials.

Checkout requires a fictional session and preserves the bag while signing in, signing up, or trying recovery. The delivery screen shows a sample address and offers free standard shipping or $15 express shipping. Review shows each selected finish and quantity, shipping, $0 illustrative tax, and the illustrative order total. The card is a fixed illustration; there are no editable payment or personal-address fields.

Choose **Successful payment**, **Declined payment**, or **Cancelled checkout** to exercise the flow. Acknowledging the simulated order is required before submission. Success creates one local demo order and clears the bag; declines and cancellations leave it intact. Closing the dialog during processing cancels the pending simulation. The receipt states that the actual amount charged is **$0.00**.

`DemoContext` persists only a whitelisted fictional session email (`sonex-demo-session-v1`) and up to 50 validated demo orders (`sonex-demo-orders-v1`) in localStorage. Invalid JSON, unknown identities/variants, invalid quantities/dates, and inconsistent order totals are ignored. The account view filters orders to the selected fictional identity; this is a UI simulation, not an authentication/security boundary. Sign out preserves orders. **Reset demo data** clears all demo sessions, orders, and the bag after an inline confirmation; unrelated storage and analytics preferences remain intact. Storage failures are tolerated, but persistence then lasts only for the current page session.

## Optional Google Analytics 4

Copy `.env.example` to `.env.local` and provide your own measurement ID:

```dotenv
VITE_GA_MEASUREMENT_ID=G-YOURMEASUREMENTID
```

Restart development or rebuild after changing Vite environment variables. This ID is public client configuration, not a secret.

No Google script loads without both a valid measurement ID and explicit acceptance of optional analytics. Refusal works without loading Google; preferences persist locally and can be changed in the footer. Withdrawal updates Google consent to denied and blocks subsequent application events. Advertising consent remains denied.

Events: `view_item`, `select_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, validated `newsletter_submit`, `demo_login_completed`, `demo_signup_completed`, `demo_checkout_started`, `demo_checkout_completed`, `demo_checkout_failed`, and `demo_checkout_cancelled`. Events carry `demo_mode: true`; newsletter events additionally use `submission_type: validated_demo` and `subscription_confirmed: false`. Email addresses, passwords, sample addresses, and payment details are never included. Demo completion does not emit a real `purchase` event. Events before consent are not replayed.

Implementation reference: [Google consent mode documentation](https://developers.google.com/tag-platform/security/guides/consent).

## Testing and actual measurements

```sh
npm test
npm run test:e2e
npm run qa:lighthouse
```

Browser tests use installed Google Chrome through Playwright's `chrome` channel. Install Chrome, or adapt the channel in `playwright.config.ts` to your installed browser. No browser download is needed on the development machine used here.

If another project already uses the default preview port, set `PLAYWRIGHT_PORT` to an unused port before running the browser suite. Verification for the demo-commerce update used port 4180 so the SaaS project's preview could keep running.

The browser suite exercises 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920px, checks overflow and images, and covers color selection, cart totals, persistence, modal keyboard containment, Escape, focus restoration, mobile links, FAQ, newsletter validation, reduced motion, and image fallbacks. Full-page screenshots are written to `qa/screenshots/` and are excluded from Git.

Read **`qa/VERIFICATION.md`** for final measured results. Lighthouse reports are saved to `qa/lighthouse/`, including raw JSON and standalone HTML reports. Measurements are local production-preview lab results, not claims about a deployed service or real-user performance.

The Lighthouse script defaults to Chrome's standard Windows installation path. Set `CHROME_PATH` to the Chrome executable on another system. It starts and stops its own preview server and headless browser.

## Fictional product and demo limitations

SONEX, the SONEX One design, all product specifications (including battery life and ANC), the $249 concept price, testimonials, and return-policy language are fictional portfolio content. Sample reviews are explicitly identified and never marked verified.

The newsletter validates locally; it neither stores nor transmits an email and never claims a real subscription. Account and checkout flows are clearly labeled simulations using supplied fictional details. Contact, privacy, and social controls open informational dialogs. No real commerce, authentication, email provider, shipping policy, or return service is connected.

## Deploy

1. Run `npm ci` and `npm run build`.
2. Upload **the contents of `dist/`** to any static host, such as Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
3. Configure the host's build command as `npm run build` and output directory as `dist`, with Node 22.12+.
4. If desired, configure `VITE_GA_MEASUREMENT_ID` in the host's build environment and rebuild.
5. For production social sharing, use your final HTTPS origin for the `og:image` URL in `index.html`, and add `og:url` / a canonical URL once an actual domain is known.

This project assumes deployment at the domain root because image paths start with `/images/`. For subdirectory hosting, update Vite's `base` and asset paths consistently. No SPA rewrites are needed: all navigation uses anchors on one page.

This delivery is a local application; no external site has been published.
