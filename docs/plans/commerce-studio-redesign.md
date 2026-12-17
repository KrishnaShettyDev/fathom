# Commerce studio website redesign

Status: in progress; editable website source location unresolved.

## Outcome and scope

Implement the user's 21 November commerce studio brief: introduce Fathom, show
seven real stores, explain three services, and preserve discovery-call booking.
Requirement IDs: user brief sections 1–7. This is the public marketing website,
not the Marketing OS application governed by Phase One product requirements.
No changes to app authentication, databases, provider integrations or client claims.

## Inspection and decisions

- The working tree was clean at inspection.
- This repository and its GitHub main branch contain the Marketing OS app.
- Vercel project `prj_z9prpg615TOd5SpAHesv5FotyIjo` serves the requested website
  from deployment `dpl_A2myDUwb7ov8k3EbMFFtfi1W7A1T`. It has no Git source link.
- Its 51 deployed files are a compiled Next.js static export, not editable TSX.
- A restored static preview is at `/tmp/fathom-landing-preview`, port 3002.
- Existing booking destination: https://calendly.com/fathom040/30min.
  No local enquiry form or email/social links were found among homepage anchors.
- Existing paid-media content is an in-page `#paid-media` section; preserve access.
- Four referenced images are absent; requested source location and references.
- Three original portrait illustrations were generated with the built-in image tool
  and saved in `output/fathom-redesign/`. No fabricated client work imagery.

## Acceptance and failure cases

Use approved hero and service copy, all seven store destinations, real project
imagery, SOFTR studio-venture label, preserved booking destination and paid-media
access. Responsive layouts at 390/768/1440px; semantic headings, keyboard access,
visible focus, reduced motion, readable contrast, native mobile card scroll with
non-drag access. Responsive images with explicit dimensions; lazy loading except
lead image. Preserve text and navigation if imagery fails. No invented case studies,
metrics, contacts, client contributions, or successful form submissions.

## Ordered implementation

1. Locate editable website source, inspect its instructions and existing patterns.
2. Preserve booking, existing wordmark, licensed fonts and paid-media content.
3. Obtain authentic project imagery and record source/approval limitations.
4. Build hero, project features/index, shared service cards, invitation and studio.
5. Update factual metadata and verify links, responsive layouts and accessibility.
6. Run existing format, lint, type, behavior and build checks; inspect final diff.

## Verification and rollout

Completed: local/GitHub repository inspection, Vercel project/deployment/file-tree
inspection, homepage anchor extraction, generation and visual inspection of three
1122×1402 portrait illustrations. Source modification, build, responsive/browser
checks and booking-flow completion are pending. No redesign deployed. The restored
original preview's HTTP 200 was verified in the earlier task, not as redesign proof.
Run source-project checks after its location is resolved; do not claim the separate
application's build as verification of this website.

## Source recovery decision (21 November)

User instructed completion after source absence was disclosed. Reconstruct an
editable Next.js static-export workspace at `apps/website`, keeping the existing
application intact. Reuse installed React/Next, DM Sans licensed font files and
existing wordmark styling. Vercel continues to accept the generated static output;
this task delivers a local preview, not an unrequested production replacement.
Browser connection currently errors before opening/claiming tabs; do not claim
visual or interactive browser checks unless this is resolved.

## Implementation and evidence

Implemented in `apps/website`: exact hero and service copy, seven real store
links, three original service illustrations, native mobile scroll snap with direct
service anchors and focusable cards, reduced-motion CSS, visible focus, preserved
Calendly flow, studio/footer, factual metadata and a secondary `/ai-media/` route.
The original `/#paid-media` fragment remains available. No backend/form was added.

Assets: authentic Secrets by B collection photo, real SOFTR box/sachet artwork,
and a labeled typeset excerpt from real Utroligsalven guestbook entry 2714.
The guestbook treatment is not an actual interface screenshot. Asset provenance
and approval items are recorded in `apps/website/README.md`.

Checks performed on Node 26.4.0 / npm 11.17.0 (repository asks for Node 24.22.1):

- `npm install --package-lock-only --ignore-scripts --offline`: passed; reported
  the Node engine mismatch. Added only the website workspace to the lockfile.
- `npm run check`: format, lint and all workspace typechecks passed. Tests initially
  failed because the sandbox prohibited local server binds (`listen EPERM`).
- `npm test` outside sandbox: all 15 tests passed, including two website tests.
- `npm run build`: first attempt compiled but Next.js stopped to emit its existing
  security advisory. Retrying the same command passed every workspace build;
  the dependency warning remains. No security gate or types were disabled.
- `npm run verify --workspace=@fathom/website`: passed rendered HTML checks for
  seven destinations, booking on both pages, internal anchors, one H1 per page,
  no fake enquiry form, explicit image dimensions, lead/lazy loading, all 15 WebP
  files, organization metadata and core text contrast (5.16:1 minimum).
- All six other stores and Calendly returned HTTP 200. Norsk Uniform returned
  403 to curl; the web reader successfully retrieved its live catalogue instead.
- Browser integration failed before tab creation/claim with a runtime error.
  390/768/1440 visual checks, crop screenshots, keyboard traversal and Calendly
  slot/confirmation UI are unverified. No test appointment was submitted.
- Next.js reports a known vulnerability in the existing pinned version. Upgrade
  before production release. The separate application's dependencies were not changed.

Status: implemented and build-verified locally; browser QA and imagery approval
remain release limitations. No production deployment was performed.

## Art-direction revision

The user now requests the Jackson Alexander reference more closely and 15 original
Claude Monet-style paintings throughout hero, navigation, work, studio and GEO.
Preserve approved positioning, real store destinations and booking. Generate 15
separate original paintings, optimize each, and integrate all 15. Painted project
studies must be labeled as editorial artwork, never passed off as store screenshots,
client photography, delivered designs or actual products. Retain the authentic
SOFTR artwork and guestbook excerpt as factual details. Medikomp stays text-only.
Use a quiet editorial grid, generous typography, a compact navigation bar and
full-bleed paintings within the content grid; no text baked into generated art.

## Final Impressionist implementation (22 November)

Completed the revised layout and 15 original Monet-inspired paintings using the
built-in image generation tool. All masters, exact prompts and a reviewed contact
sheet are saved under `output/fathom-monet/`; 45 responsive WebP derivatives and a
96px navigation mark are integrated. Hero art is prioritized and later art lazy
loads. Painted work is explicitly labeled editorial. Original source photography
and SOFTR packaging are accessible via native details controls. Navigation now
includes GEO; its section links to the preserved research/paid-media page.

Final changed-code checks: `npm run typecheck --workspace=@fathom/website`,
`npm run lint`, `npm run test --workspace=@fathom/website`, and
`npm run build:website` passed. The static export includes `/`, `/ai-media/`,
`/robots.txt` and the favicon. Local homepage HTTP readiness returned 200 after
integration. `git diff --check` passed. The final exported-HTML check verifies all
15 distinct paintings are actually referenced on the homepage, not merely generated.

A previous full `npm run check` passed formatting, lint, all workspace types and
15 tests, then stopped on Next.js's dependency-security reminder after compilation.
The final website build passed; the existing Next.js security warning remains a
production-release concern. No ignored build errors, suppressed types or weakened
checks were introduced. Static robots metadata is a typed, force-static route.

Browser review remains blocked by the same connection runtime error, including
a fresh session attempt. Do not claim responsive screenshot/keyboard/Calendly
interaction verification. Client asset approval items remain in the website README.
The website is implemented and locally served; it has not replaced production.

## Homepage opening revision (23 November)

User rejected the repetitive Monet garden direction and supplied two Pinterest
references. Both images were retrieved and visually inspected: saturated classical
illustration with strong silhouettes; and a cream retro-computer product hero with
serif editorial typography. Start with the homepage opening, not another batch of
15 similar illustrations. Generate one distinct original commerce-specific hero:
a retro terminal housing a miniature boutique. Pair it with licensed Instrument
Serif from the original deployed website, a clean split layout, and the existing
headline/booking. Remove the water-lily navigation ornament. Preserve the current
work, services and links during this focused iteration; later imagery remains to
be revised. Verify image dimensions, source integration, build and existing tests.

Homepage-opening result: replaced the garden panorama with original retro-terminal
boutique artwork; replaced the navigation water lily with the plain wordmark;
introduced licensed Instrument Serif regular/italic and an editorial split hero.
Copy and booking are preserved. Master and exact built-in image prompt are saved
in `output/fathom-homepage-v2/`. 480/960/1600px WebP variants and OG metadata updated.
Lower-page imagery remains unchanged for the next art-direction iteration.

Verification: website build (including TypeScript), root lint, website tests (2),
export verification, `git diff --check`, and local HTTP 200 passed. Export checks
now reject the old hero/navigation artwork and validate the replacement's loading
and dimensions. Browser visual review remains unavailable from the earlier
connection failures; no new browser screenshots are claimed.

## Full-site sculptural revision (23 November)

User approved the retro-terminal homepage and requested the same direction across
the entire website. Keep that hero intact. Replace the remaining 13 Impressionist
images with distinct conceptual object studies: fashion drapery, a water vessel,
a tactile guestbook, workwear, a boutique facade, family ceramics, storefront
architecture, a sizing decision, search indexing, a collaborative studio table,
material samples, a discovery apparatus, and a welcoming conversation space.
Vary viewpoints, scale, compositions and accent colors; do not repeat computers,
ponds, gardens or statues throughout. Preserve real-store links, editorial-artwork
labels, original source details, service copy and Calendly. Extend serif headings
and restrained warm surfaces to every section and the secondary AI-media page.
No backend, deployment or client-outcome changes. Verify all new assets are used,
no Monet imagery remains in rendered pages, performance dimensions/loading,
format/lint/types/tests/build, and local HTTP readiness.

Result: all 13 replacement artworks are integrated, with the approved hero
unchanged. Work, services, studio, contact and both GEO surfaces use the new
direction. Shared `Artwork` component uses typed dimensions and responsive WebP;
headings use Instrument Serif throughout. GEO text sits alongside the art instead
of obscuring it. Old public Monet derivatives are archived outside the deployable
assets. Real collection/packaging details, seven destinations and Calendly remain.
Masters, exact prompts and the inspected contact sheet are in
`output/fathom-sculptural/`. No production deployment was made.

Verification passed: `npm run build:website` (includes TypeScript), `npm run lint`,
`npm run test --workspace=@fathom/website` (2 tests),
`npm run verify --workspace=@fathom/website`, `npm run format:check`, and
`git diff --check`. Local homepage and AI-media route returned HTTP 200.
Export checks validate all 13 artworks, reject Monet references, preserve the
approved hero loading priority, and check links, anchors, image files/dimensions,
alternative text, organization metadata and text contrast (minimum 5.21:1).
React component review found no new client state, effects or dependencies.
Browser connection remains unavailable; 390/768/1440 visual and interactive
keyboard/booking verification remains unperformed. Client photo reuse/packaging
approval notes remain in the website README. Runtime used Node 26.4.0 rather than
the repository's requested Node 24 range.
