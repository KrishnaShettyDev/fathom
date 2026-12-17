# Website marketing and SEO services

Status: released

## Outcome and scope

The public site keeps its current editorial design. It now presents Marketing
(UGC content, Meta Ads, Google Ads) and SEO alongside GEO. These requirements
come from the user brief, not from Marketing OS PRD features.

- Navigation links to Marketing and to "SEO & GEO".
- A new homepage section, `#marketing`, has three offers: `#ugc`, `#meta-ads`
  and `#google-ads`.
- `#geo` has SEO (`#seo`) and GEO (`#generative-search`) offers. The services
  card is renamed "SEO & GEO".
- Non-goals: visual redesign (a claymorphism direction was built, then reverted
  at the user's request), platform logos, partner badges, results or ROAS claims.

## Decisions

- Copy lives in `lib/content.ts`. It reuses the existing hairline,
  eyebrow and muted-text patterns. There is one new CSS block (`.offer-grid`).
- Meta and Google are named as text only. An ad-spend disclaimer says spend is
  paid to the platforms and that ROAS, CPA and rankings are not promised.
- The offer lists are proposed wording. The owner should confirm the actual
  scope, for example UGC usage rights and ad-account management.

## Verification (11 December 2026)

Passed: npm run lint; npm run typecheck --workspace=@fathom/website;
npm run test --workspace=@fathom/website (19 tests); npm run build:website;
npm run verify --workspace=@fathom/website, which now checks the new anchors,
navigation and copy, and rejects partner/ROAS claims; git diff --check.
npm run format:check fails only on the untracked `website-organic-tech.md`,
which this change did not create. Next 16.4.3 stops alternate builds with a
security advisory notice. Rerunning succeeds, and the upgrade is out of scope.

## Images, email and booking (11 December 2026)

- UGC offer artwork `marketing-ugc` was generated with ElevenLabs using the existing
  sculptural art direction. The prompt and master are in `output/fathom-sculptural/`.
  WebP derivatives were made with sharp. The 1600px file is upscaled from the
  1280px master.
- Meta Ads and Google Ads images are blocked: the ElevenLabs free plan allows three
  images a day, and Higgsfield has no credits. Their prompts are ready to run
  when quota allows. Until then those two offers show text only.
- Booking now uses Cal.com (`cal.com/fathom-0k6zpk/30min`, HTTP 200 checked).
  The contact section and footer show fathom040@gmail.com as a mailto link.
  The Cal "copy prompt" widget was not embedded. It loads third-party script and
  images, and the plain booking link covers booking.
- Verifier: 14 artworks, Cal.com on both pages, no Calendly links, and only the
  studio mailto is allowed. Passed lint, typecheck, test (20), build and verify.

## Release (11 December 2026)

Production deployment `dpl_nxVrRuGMjAwAwh6VzjpQRRcU6a6C` is READY at
https://fathom-lac.vercel.app (Vercel project `fathom`). The live homepage, the
AI-media page and the UGC image match the verified export byte for byte. Live
HTML has Cal.com booking, the studio mailto, `#marketing` and no Calendly links.
`vercel link` wrote a CLI token file into `out/`. It was deleted, and the public
path returns 404.
Rollback target: `dpl_F5ngRqHwQPDwBJynC1nkXfxLTZR1`.
