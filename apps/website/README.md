# Fathom public website

Editable reconstruction of the Next.js static export at fathom-lac.vercel.app.
The Marketing OS application remains in `apps/web`. The public website uses the
same installed Next.js/React versions and the deployed site's licensed DM Sans.

From the repository root:

```sh
npm ci
npm run dev:website                 # http://localhost:3002
npm run build:website               # apps/website/out
npm run verify --workspace=@fathom/website
```

The `out` directory is a static artifact suitable for the existing Vercel static
hosting setup. No deployment or account configuration was changed. Do not deploy
the Marketing OS application's output as this website.

Booking links go to Cal.com (cal.com/fathom-0k6zpk/30min); the contact
section and footer show fathom040@gmail.com. There was no local enquiry
form to migrate. `/ai-media/` retains the organic baseline and paid-media offer;
`/#paid-media` remains a working secondary-service anchor. No email or social
links were invented. All portfolio descriptions come from the supplied brief,
and SOFTR is explicitly labeled a studio venture.

## Assets and approval

- Secrets by B: authentic collection photography from its public storefront,
  `https://secretsbyb.com/cdn/shop/files/Amina_dress_og_Rosalie_kjole_brun.jpg?v=1788428219`.
  Confirm permission for portfolio reuse before public release.
- SOFTR: real box/sachet artwork from its storefront,
  `https://softrshop.com/cdn/shop/files/15_Pack_Concept_724x.jpg?v=2305332701475274604`.
  Confirm this is the packaging version to showcase.
- Utroligsalven: a typeset excerpt of published guestbook entry 2714, Roald,
  8 December 2022: “Er kjempe fornøyd kjapp levering”. Source:
  `https://utroligsalven.no/pages/gjestebok`. This is an explicitly labeled excerpt,
  not a captured interface or a claim about Fathom's results. The live search link
  opens the real guestbook. An approved screenshot can replace it later.
- Current artwork: the approved retro-terminal hero lives in
  `../../output/fathom-homepage-v2/`. Thirteen distinct sculptural studies extend
  that direction across work, services, GEO, studio, contact and `/ai-media/`.
  Masters, exact prompts and a contact sheet are in `../../output/fathom-sculptural/`.
  Responsive 480/960/1600px WebP derivatives are in `public/images/`.
  The artwork is conceptual, not client product photography or delivered designs.
- DM Sans, Instrument Serif and their licenses are retained from the deployed site.
- Medikomp remains a text entry. No unapproved design material was invented.

The four referenced design attachments were not supplied. The implementation
follows the written brief. Browser connection errors prevented the requested
390/768/1440 visual review, screenshot capture and interactive keyboard/booking
checks. HTTP and static HTML validation do not establish those results.

## Current visual direction

The approved split hero is unchanged. Instrument Serif headings, warm paper,
restrained navigation and varied sculptural still lifes now run through the whole
site. Real client photography and SOFTR packaging remain in expandable details.
The old Monet imagery is archived in `../../output/fathom-monet/` and is no longer
shipped in the public asset directory. Earlier miniature art is retained in
`../../output/fathom-redesign/`.

The export verifier checks all 13 replacement artworks, rejects the old imagery,
preserves the hero priority, checks seven store links and booking on both pages,
resolves internal anchors, and checks image dimensions, alternatives and text
contrast. It does not replace interactive browser testing.

## Editorial refinement (23 November)

The latest release uses the existing licensed DM Sans throughout, rounded actions,
arrow-free navigation, spacious work rows and optional one-time scroll reveals.
All existing imagery and copy except the requested hero are preserved. Eight local
AI marks identify the search landscape (sources/license in `public/logos/`).
Northern Quick Chip Auto Glass is linked as user-supplied SEO/GEO work without
ranking or revenue claims. Shopify certification is pending confirmation; current
copy says Shopify development. See `docs/plans/website-editorial-refinement.md`
from the repository root for current release evidence and verification limits.
