# Project status · 5 December 2026

## Application

- Astro generates a static, responsive restaurant site. The homepage now includes a cinematic hero, About, six signature dishes, four menu cards, weekday lunch special, four menu commitments, dining experience, bulk orders, six-image gallery, and visit details.
- Homepage image slots are bound to the manifest; desktop hero uses 16:9 and its mobile source uses 3:4, dish/gallery cards use 4:3, and menu covers use 3:4. The optional three-slide hero is manual-only and disabled by default. Below-fold imagery is lazy-loaded and sections use reduced-motion-aware scroll reveals.
- `reference/Romix Menu Revised.pdf` is an 11-page scanned menu. Its text was transcribed into typed JSON datasets; the menu pages show source-backed prices and clearly mark unresolved rows. The original PDF is downloadable at `/menus/romix-menu.pdf`. Synthetic restaurant interior/exterior imagery remains labeled in local preview and omitted from release output.
- Static pages include `/private-dining/`, `/reserve/`, `/order/`, `/order/catering/`, `/gifts/`, `/about/`, `/contact/`, `/gallery/`, `/offers/`, `/privacy/`, and `/terms/`, alongside the existing menu routes. The custom 404 page provides navigation back to the site.
- Shared Astro components provide the sticky header, contact bar, desktop and mobile navigation, accessible submenus, footer, editorial hero, buttons, breadcrumbs, social links, and optional WhatsApp shortcut.
- `src/config/site.ts` is the source of truth for contact details, external URLs, service flags, and build environment. Unconfirmed information is blank. All navigation remains visible locally; public release builds suppress disabled services and require configured contact channels for enquiries.
- `ResponsiveImage.astro` resolves image URLs, variants, dimensions, alt text, and focal point from `src/data/image-manifest.json`. Layouts use bundled Cormorant Garamond and Jost variable fonts.
- Synthetic imagery is labeled as development illustration. Local production preview remains visibly marked and noindex. Public About and Gallery content hides placeholder or unapproved photography; disabled services and unapproved offer previews are omitted from release routes.

## Asset and Docker baseline

- The manifest contains 63 permanent image slots and the generated library has 185 deterministic placeholder files, including responsive variants. The supplied menu PDF is preserved in `reference/`; no real restaurant photographs have been supplied.
- Docker Compose provides the live Astro development service at `localhost:4321` and optional Nginx production preview at `localhost:8080`.
- Raw references remain excluded from Git and Docker build contexts. Asset processing stays in the separate optional Python service.

## Menu data and review

- Static routes `/menu/`, `/menu/lunch/`, `/menu/dinner/`, `/menu/drinks/`, `/menu/desserts/`, and `/order/catering/` render source-backed menu datasets. The lunch page includes serving hours and PDF notes; regular food categories are not described as unavailable during lunch.
- 107 canonical regular menu records consolidated from 113 printed item/variant rows, 11 lunch combos, five bulk-order records, and six signature entries (four canonical references and two review-only entries) are represented in JSON. No synthetic prices are used. Eleven unavailable price cells remain null; beverages listed at MRP have no fabricated numeric price.
- See [MENU_VERIFICATION_REPORT.md](MENU_VERIFICATION_REPORT.md) for transcription method, counts and manual review issues. The PDF is image-only; rows flagged for review need owner/source clarification before public release.

## Enquiries and gallery

- Reservation and catering forms validate required fields in the browser, set the date minimum using `Asia/Kolkata`, and do not persist customer input. A configured WhatsApp number opens a URL-encoded message; local development shows a message preview when that number is empty. Enquiries are explicitly not confirmations.
- The contact map is loaded only after a visitor clicks its button and a confirmed address is configured. Social profiles, call links and ordering cards use only configured URLs/numbers.
- Gallery content is manifest-backed and uses the existing asset slots. Category filters and a native accessible dialog provide lightbox navigation, Escape handling and focus restoration. Placeholder entries remain visible only in local development.
- Privacy and terms routes are draft shells marked for owner/legal review. Offers and vouchers are development-only concepts, with no prices or active sale claims.

## Pending owner information

Confirmed address, phone, WhatsApp, email, hours, canonical URL, maps/social/business profile URLs, ordering URLs, reservation and gift services, final logo, and real restaurant photographs.

## Validation

- `docker compose exec -T romix-dev npm run check`: passed with zero errors, warnings, or hints.
- `docker compose exec -T romix-dev npm run build`: passed; generated 26 static routes.
- Release-mode build passed and omitted private dining, reservation, online ordering, catering, gifts and offers while their features/channels remain unconfigured. It retained About, Contact, Gallery, Privacy and Terms pages; unapproved About/Gallery photography was absent. The regular development build was restored afterward.
- All 11 requested page routes returned HTTP 200 from both `localhost:4321` and `localhost:8080`; an unknown route returned the custom 404 with HTTP 404.
- Generated form and gallery controls were checked in both served pages. The WhatsApp utility passed URL-encoding and missing-number checks. DOM-mock interaction checks inside Docker passed for the Asia/Kolkata date minimum, local preview, WhatsApp handoff, gallery filtering, lightbox previous/next, close and focus return, and map click-to-load. Generated inline scripts passed Node syntax checks.
- The map has no configured address, so it correctly renders the pending-location message and does not load an iframe. Interactive browser screenshot review was not available in the environment.
- `romixhof-prod` was rebuilt from the normal local preview and reports healthy. No commit, push or deployment was performed.

## SEO and marketing foundation · 5 December 2026

- Added reusable page metadata for title, description, canonical, Open Graph, Twitter/X, favicon, and crawler directives. The social share image is read from the asset manifest and is emitted in release metadata only after the asset is real and approved.
- Added Restaurant JSON-LD using configured business facts only. No rating or review schema is produced. Locality, address, phone, hours, canonical host, and social URLs remain blank until verified.
- Added static `robots.txt` and `sitemap.xml` endpoints. Local and unapproved release builds are noindex; robots allows crawling so engines can read the noindex directive. The sitemap is empty unless release indexing is approved. Disabled services, development routes, unapproved offers, and unapproved legal pages are excluded from sitemap output.
- Added configuration-driven campaign landing routes. Existing campaign entries remain development-only samples with no offer prices or active terms.
- Added optional GA4 and Meta Pixel integration with disabled defaults, release and approval gates, consent-event gating, allowlisted events and parameters, and no customer form data. Consent withdrawal updates Google consent and revokes Meta Pixel consent.
- Added allowlisted UTM forwarding across same-origin links. UTM data is not stored or sent to external URLs.
- Added Google Search Console, Google Business Profile, metadata, consent, event, and campaign setup instructions in `docs/SEO_GUIDE.md`, `docs/ANALYTICS_GUIDE.md`, and `docs/DIGITAL_MARKETING_INTEGRATION.md`.

- Validation: `docker compose exec -T romix-dev npm run check` passed with zero diagnostics. The normal build generated 21 static pages. The approved-only staging step found 0 approved image files out of 63 slots (all 63 are placeholders), staged the favicon, and reported no missing image slots.
- The rendered preview metadata audit found 20 content pages with unique titles and nonempty descriptions. The homepage includes the favicon and Restaurant schema, uses noindex while the canonical host is unset, and has no unverified address/phone/location or fake rating/review fields. Robots allows crawling for noindex evaluation, and the sitemap has no URLs until indexing is approved.
- A non-publishing release-mode Astro build generated 12 pages. Inspection confirmed `noindex`, no placeholder social image, verified-only Restaurant JSON-LD, crawlable robots directives for reading noindex, an empty sitemap, the favicon, and omission of disabled service, offers, and development routes. Strict public release remains blocked by the required placeholder assets and the unconfigured canonical/business details.
- Normal preview output was restored after release-mode validation. No commit, push, or deployment was performed.
