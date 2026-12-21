# Studio pages

Status — locally verified

## Outcome and scope

Owner brief outside Phase One. STUDIO-07 gives journalists a downloadable press kit with real logos and guidelines. STUDIO-08 answers two common owner questions using research. STUDIO-09 gives each of five services its own route. STUDIO-10 introduces seven specialisms with illustrated avatars and a team note.

## Decisions and acceptance

Use the existing Next static export, marketing metadata, brand assets and navigation. Preserve private /team and its robots exclusion. Use /our-team/ and no invented employee identities. No workspace, provider, tracking or deployment changes. Survey challenges are a proxy for owner questions, not a global query ranking. Include primary sources in the articles. Unknown slugs should return 404, and the ZIP should open offline with all assets.

## Ordered steps and verification

1. Extract common public navigation and update the export allowlist.
2. Add original content, art, downloads, dynamic static routes, metadata and sitemap.
3. Run npm run check, FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing, unzip -t, Chromium navigation and responsive checks, and git diff --check. Inspect the exported routes and diff.

## Evidence

The two topics reflect the top challenges in Constant Contact’s April 2024 Small Business Now release. Each post links to the research and relevant Google guidance. The avatars represent roles, with no fabricated names or biographies.

- `npm run check` passed on retry with 26 tests. Corrected initial tuple typing failures. Next 16.4.3 issued its existing security advisory during the first workspace build. Upgrade before production.
- `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` passed. An independent HTML check found matching canonicals and no noindex directive on all 12 sitemap entries. `unzip -t apps/web/public/press/fathom-press-kit.zip` passed for 11 files.
- `node /private/tmp/studio-pages.cjs` passed at 320, 390, 820 and 1440 px. Checked image decoding, overflow, service navigation, 404s, profile count and nine download controls. Corrected a browser test that changed image attributes before hydration and stopped a stalled diagnostic run. Inspected screenshots and public files. `git diff --check` passed. No deployment.

## STUDIO-10 revision — one studio image

Replace the avatar grid with a single wide monochrome illustration of a studio meeting based on the supplied reference. Preserve the seven disciplines, booking link and note. Public team route only. Prepare the WebP, remove unused portrait styling and exclude the old avatars from the public export. Verify one decoded image without cropping or overflow, all seven roles and booking access using Chromium at the widths above. Repeat the repository, export and diff checks.

Locally verified. The generated 1774 × 887 scene shows seven figures and replaces all individual avatars in the export. `node /private/tmp/studio-pages.cjs` passed at 320, 390, 820 and 1440 px with one uncropped image, seven roles and the booking link. `npm run check` passed on retry after the existing Next.js advisory. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` and `git diff --check` passed. Checked exported HTML and files for the new WebP and absence of the old portraits.

## STUDIO-11 — animate the Fathom wordmark

Use the existing brand paths for a brief header entrance, a footer reveal on scroll and a small hover or keyboard response. Keep home links, static press assets and layout dimensions intact. Reduced motion must show the completed logo immediately. Implement in the shared studio frame, then check motion, final geometry, links and overflow with desktop and mobile Chromium. Repeat the build, export and diff checks above.

## STUDIO-12 — cursor

Add a branded pointer accent to the shared public frame. Keep native cursors, text selection, links, keyboard focus and touch intact. Respect reduced motion and avoid intercepting events or running an idle animation loop. Verify link hover, pointer exit, touch and motion preferences with the logo checks.

## STUDIO-13 — global service line

Replace the homepage location badge with the requested worldwide service line and an animated wireframe globe. Keep Bangalore in the footer. Verify movement, reduced-motion fallback and small screens alongside STUDIO-11 and STUDIO-12.

STUDIO-11 through STUDIO-13 locally verified. Corrected a missing type import and replaced the unreliable scroll timeline with a one-time intersection trigger. `node /private/tmp/fathom-mark.cjs` verified header and footer path geometry, entrance animations, hover, home navigation, cursor states, touch, rotating globe and reduced motion. `node /private/tmp/studio-pages.cjs` passed at 320, 390, 820 and 1440 px with a nonblocking image loading hint for voice.webp. `npm run check` passed with 26 tests on retry after the existing Next advisory. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` and `git diff --check` passed. No deployment.

## STUDIO-14 — studio introduction and Northern Quick Chip Auto Glass

Owner request. Add the supplied London project to All and Web using the project's own public /images/herobg-glass.webp from https://northernautoglasslondon.ca/. Keep Apps unchanged. Introduce Fathom’s point of view in three original paragraphs without attributing another studio’s biography or products to Fathom. No deployment or workspace changes.

1. Update public content, artwork and responsive grid. Test project counts, link identity and unique art.
2. Repeat npm run check, landing export, Chromium filter and layout checks, and git diff --check.

Locally verified. `node /private/tmp/fathom-studio-test.cjs` passed at 320, 390, 820 and 1440 px with 10 All, 8 Web and 2 Apps entries and a working team link. Reviewed desktop and mobile screenshots. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` passed and the export included the new URL, art and introduction. `npm run check` passed with 26 tests on retry after the existing Next advisory. `git diff --check` passed. No deployment.

## STUDIO-15 — pixel mark and favicon

Locally verified. The studio request covers the shared tab icon and the header and
footer Wordmark in apps/web. Keep the lettering, printed assets, accessible
home links and workspace logic unchanged. No Phase One data or API changes.

1. Match a high-contrast 16px favicon to a stepped F using the existing SVG.
2. Loop a pixel wave through the symbol only. Preserve the original mark
   without motion or CSS and avoid clipping or moving the navigation.
3. Check two cycles, keyboard links, reduced motion and icon loading at desktop
   and mobile widths. Run npm run check, the landing export and git diff --check.

`npm run check` passed on retry with 46 tests. The existing Next.js advisory
interrupted both `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`
attempts. Running `FATHOM_SITE_URL=https://fathom-lac.vercel.app/ node node_modules/next/dist/bin/next build --webpack`
again in the same generated source directory succeeded. The advisory remains.
`node /private/tmp/pixel-check.cjs` passed on localhost at 1440 and 390 pixels
for both logo links, two sampled cycles, the icon response, reduced motion and
horizontal overflow. Inspected screenshots and ran `git diff --check`. No deployment.

## STUDIO-16 — wordmark and hero motion

Extend the header and footer pixel loop through all six letters. Reveal the
homepage headline and supporting sentence once in reading order. Keep copy,
links, fonts and layout intact. Scope is the shared studio CSS and home page
only, with no Phase One, data, favicon or deployment changes.

1. Follow the existing SVG order and footer visibility trigger.
2. Stagger the hero lines and paragraph using CSS. Show complete text without
   animation under reduced motion and prevent clipping at small widths.
3. Test both loops, hero timing, text, reduced motion and overflow in Chrome.
   Run npm run check, the landing build and git diff --check.

`node /private/tmp/word-check.cjs` verified two sampled letter cycles in both
links, entrance order, copy, overflow and reduced motion at 320, 390, 820 and
1440 px. Kept the same line boxes with motion disabled after the first check
showed a height difference. The Next.js advisory interrupted
`FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`.
`FATHOM_SITE_URL=https://fathom-lac.vercel.app/ node node_modules/next/dist/bin/next build --webpack`
passed inside the generated source directory. The advisory remains unresolved.
Locally verified. `npm run check` passed on retry with 46 tests. `git diff --check` passed.

## STUDIO-17 — four storefronts

Add the four owner-supplied links to the existing studio work grid in apps/web.
Keep the two apps and earlier projects intact. No Phase One or deployment changes.

1. Use public artwork from the storefronts. Norela currently redirects to its
   coming-soon page, so use the public logo and label the project accordingly.
2. Add the four Web entries and test distinct URLs, images and category counts.
3. Verify 14 All, 12 Web, 2 Apps, working links, loaded covers and no overflow
   in Chromium. Run npm run check, the landing export and git diff --check.

Public image sources in card order

- [Miss Poster](https://missposter.shop/cdn/shop/files/PinkSheep_05_71a6e74f-6595-454a-9439-880e4a5f1ea7.jpg?v=1793582395&width=768)
- [ProBrush](https://probrush.dk/cdn/shop/files/8i1_airstyler_miljopers_closeup_1x1_1.jpg?v=1754140011&width=768)
- [The Fleece Brand](https://thefleecebrand.com/cdn/shop/files/hf_20260928_063727_e0faa138-2d43-40db-ab51-cdf89f785140.png?v=1790578035&width=768)
- [Norela](https://norela.no/cdn/shop/files/NorelaBlank.png?v=1741559764)

Locally verified. `npm run check` passed on retry with 47 tests. The existing
Next.js advisory interrupted `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`.
After syncing the final shawls and blankets label, `FATHOM_SITE_URL=https://fathom-lac.vercel.app/ node node_modules/next/dist/bin/next build --webpack`
passed from the generated source directory. The advisory remains.
`node /private/tmp/fathom-work.cjs` passed at 320, 390, 820 and 1440 px for all
three filter counts, destinations, loaded covers and overflow. Inspected the
desktop grid. `git diff --check` passed.
