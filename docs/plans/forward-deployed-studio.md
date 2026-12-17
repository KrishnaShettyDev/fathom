# Forward-deployed AI marketing studio

Status — locally verified

## Outcome and scope

STUDIO-01 (owner brief, outside Phase One) — explain how embedded marketing engineers work and present all five services. STUDIO-02 — link the nine supplied projects, booking and email. STUDIO-03 — follow the Isomeet reference with original photography, responsive movement and keyboard controls. No invented results, workspace changes, data collection or production deployment.

## Inspection and decisions

The saved export and Next source predate the live Bangalore site. Replace the public home, update the marketing metadata and static export, and retain the live AI media URL as a route into relevant services. Keep the protected application separate. Use existing DM Sans and Instrument Serif with CSS motion and client islands. Project art is illustrative.

## Acceptance and failure cases

Check every link, navigation and filter. Keep contact and projects available without motion, avoid overflow on narrow devices, support keyboard and paused slides, and maintain the origin validation tests.

## Ordered implementation and verification

1. Prepare original WebP assets and typed project and service content.
2. Build navigation, rotating hero, process, portfolio, services and contact.
3. Align metadata and export. Run npm run check, FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing, Chromium desktop/mobile checks and git diff --check. Inspect the diff and serve locally.

## Local evidence

Locally verified on 2026-12-17. The editable Next server runs on loopback port 3000. The AI media route has new copy and a return link. Fourteen generated WebP images illustrate services and projects. No production changes or bookings.

- `npm run check` passed on retry including formatting, lint, types, 23 tests and workspace builds. Initial internal link lint errors were corrected. The worker port test required local bind permission. Next 16.4.3 stopped the first builds for a security advisory and warned again on successful retry. Resolve before production release.
- `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` passed. Reviewed changed public files and export allowlist. `git diff --check` passed.
- `node /private/tmp/fathom-studio-test.cjs` passed Chromium at 1440, 820, 390 and 320 pixels with reduced motion. Checked menu, filter counts scoped to the work section, image decode, overflow and AI media return. `node /private/tmp/fathom-animation.cjs` passed autoplay, pause and all service destinations. Browser scripts are local evidence only.

## STUDIO-04 — painted poster revision

Replace photography across the public experience with artwork guided by the supplied fisherman poster. Preserve navigation, project destinations and app boundaries. Prepare 14 painted WebPs, then implement the paper, clipped artwork and monochrome backdrop in CSS with live text. Check local asset paths and social metadata, then rerun the commands above. Verify long service names, responsive crops, motion controls and image decoding. No publishing.

The revised hero and metadata lead with revenue, time savings and autonomous systems built around daily workflows. All 14 illustrated prints replaced the photo references in the public build. `npm run check` passed on retry (24 tests, same Next advisory). `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`, `git diff --check` and `node /private/tmp/fathom-studio-test.cjs` passed. Reviewed the poster, long title and project grid in Chromium. No production release.

## STUDIO-05 — visual identity and art direction

Owner brief. Keep revenue positioning, five services, nine projects and contact paths. Replace repeated painted scenes with woodblock prints, geometric architecture and experimental film. Use a shared F mark, cream paper, dark ink, numbered perforated stamps and simple typography. Public web and export only. No analytics, paid fonts or deployment.

1. Prepare distinct square artwork, logo and browser icon. Define the visual rules.
2. Pair complementary stamps in the hero. Make service and project images visible without animation. Retain keyboard links, reduced motion and mobile navigation.
3. Check unique files and crops, long names and control focus. Repeat the full check, static export, desktop/mobile browser tests and diff inspection above.

Locally verified. The guide and SVG files live under docs/brand. The public export contains 16 distinct WebP assets and the vector wordmark. `npm run check` passed on retry with 25 tests including unique artwork and service pairing. The existing Next.js advisory interrupted the initial build and remains unresolved. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`, `node /private/tmp/fathom-studio-test.cjs`, `node /private/tmp/fathom-animation.cjs` and `git diff --check` passed. Inspected mobile and desktop screenshots, including the longest stamp label and footer. No production changes.

## STUDIO-06 — hero loop and footer

Remove the hero pause button and continue cycling after pointer interaction and dot selection. Keep focused links stable for keyboard users and respect reduced motion. Build a responsive public footer with the reverse wordmark, animated postmark and existing navigation. No changes to project content or deployment.

1. Adjust timer and slide transitions. Add the footer and motion styles.
2. Verify wraparound, dot selection, keyboard focus, reduced motion, links and narrow screens in Chromium. Repeat the repository check, landing export and diff checks above.

Locally verified. `node /private/tmp/fathom-loop.cjs` passed last-to-first looping after dot selection with the pointer over the artwork, the following transition, reduced motion, footer flight movement, Services and Back to top. Inspected desktop and mobile footer screenshots after correcting the plane’s anchor. `node /private/tmp/fathom-studio-test.cjs` passed at four widths after scoping the menu selector to Main. `npm run check` passed on retry with 25 tests after the existing Next.js advisory. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing` and `git diff --check` passed. No deployment.
