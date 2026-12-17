# Services-first landing page

Status: public landing deployed to Vercel and browser verified; full app remains separate.

## Outcome and scope

Introduce Fathom as a hands-on GEO (generative engine optimization) agency for
brands, with an embedded delivery model from baseline through implementation and
ongoing review. User-requested services positioning extends the product brief;
the agency offer does not claim the Phase One application publishes content.
Supports CORE-007 accessibility and the PRD's forward-deployed operating approach.
No fabricated clients, testimonials, results, prices or visibility guarantees.

## Inspection and decisions

Reuse Instrument Serif, DM Sans, warm paper, cobalt, BrandMark and existing icons.
Build in the existing Next app; no separate hosting, dependencies or deployment.
The homepage becomes public and works without Supabase. Move the protected
workspace entry to /overview and update sign-in, workspace navigation and return
links. Preserve authorization, cookie scope and root-layout revalidation.
No provider, database, billing or agency entitlement changes.

## Acceptance and failure cases

Clear service proposition, scope, delivery process, engagement explanation, FAQ
and inquiry path. Responsive desktop/mobile composition, keyboard-visible focus,
semantic headings and working section links. Contact destination is pending user
input; a local brief download must explain it does not submit or transmit data.
No nonfunctional booking buttons or invented contact address. Marketing metadata
is indexable only on the public page; protected routes retain noindex defaults.

## Ordered implementation and verification

1. Build the public page and scoped styles using existing assets.
2. Move workspace entry and update navigation/redirect callers.
3. Implement an honest inquiry brief workflow; use supplied contact when available.
4. Run npm run check, real Chromium desktop/mobile and interaction checks, inspect
   git diff --check and update evidence. Authenticated live checks remain blocked
   by the existing Supabase setup prerequisite. No migration or deployment.

## Evidence (3 November 2026)

Implemented in the existing app. No hosting service or dependency was added.
`npm run check` passed formatting, lint, types, all 19 existing tests and production
builds on host Node 24.21.0 in approved execution. The sandboxed attempt failed
three pre-existing local-port tests with EPERM; those passed outside the sandbox.
A synchronous hydration-state effect was rejected by lint and replaced with React's
server/client snapshot mechanism; no failing rule was disabled.

Real Chromium checks via `node /tmp/fathom-landing-check.mjs` passed: public home
without Supabase, single h1/main, index metadata, section targets, keyboard skip
link and FAQ expansion, required input validation, brief file contents, no form
POST, and disabled submission without JavaScript. No horizontal overflow at 1440,
390 or 320px. Desktop/mobile full-page screenshots visually inspected. Final
artifacts: `/tmp/fathom-landing-a36iA3/results.json` and screenshots in that directory.
Normal browsing recorded no runtime exceptions or failed requests. Disabling
scripts and navigating generated one empty loadingFailed event in the harness;
this is recorded separately from normal-operation checks, not hidden as a pass.

The protected /overview and /login both reached the real setup gate without a
configured database. Added HTTP regression assertions for public-home isolation,
authenticated /overview and anonymous redirect to the existing isolated harness;
these remain unrun because Docker/Supabase and pinned Node are unavailable.
No permission predicates or cookie scope changed. Root-layout revalidation remains
intact; workspace-only settings revalidation now targets /overview.

Contact destination remains pending. The inquiry form downloads a local text
brief, explicitly says nothing is sent, stores nothing, and includes a no-JavaScript
message. It is not a connected lead inbox. Deployment, actual client sign-in and
full assistive-technology/contrast acceptance remain unverified. Source changes
reviewed for unrelated edits and secrets; `git diff --check` passed.

## Conversion and branded imagery follow-up

Status: in progress. User requests stronger conversion copy, branded AI-generated
images, named AI discovery platforms and paid AI advertising positioning. User
also explicitly requests removing the technical setup screen: /setup now redirects
to the public homepage when configuration is missing, or login when configured.
No mock auth or database bypass is introduced.

Deliver two custom raster illustrations in the established warm paper/cobalt
palette. Show ChatGPT, Claude, Gemini, Copilot and Perplexity as discovery surfaces,
not partners or universal ad inventory. Verify official advertising documentation;
separate organic GEO from paid placement, with eligibility/market/access limits.
Agency strategy and manual execution are distinct from the Phase One app; no
advertising integration, spend or campaign execution is added.

Sharpen the headline, unify CTAs around a concrete first-step brief, explain
initial deliverables and reduce required fields. Keep the local-only inquiry
behavior explicit until a real contact destination is supplied; no conversion-lift
claims without measurement. Save prompts/assets and verify image loads, responsive
layout, CTA/form/FAQ behavior, /setup redirect, npm run check and git diff --check.

Advertising claim sources (checked 3 November 2026):

- https://ads.openai.com/ — ChatGPT Ads Manager, labeled placements distinct from answers.
- https://openai.com/index/new-ways-to-buy-chatgpt-ads/ — purchasing through Ads Manager/partners.
- https://about.ads.microsoft.com/en/blog/post/july-2025/how-generative-ai-is-reshaping-search-a-qa-with-nicole-schumacher — ads in Copilot derive from Microsoft Advertising campaigns.

Paid-media section must describe planning, creative and account-eligibility review
before any launch. Do not imply Claude/Gemini ad inventory or confirmed Fathom
platform partnerships. User-authorized services positioning is not an app release.

### Conversion/image evidence

Two built-in generated illustrations were inspected and copied into the project
as `ai-discovery-v1.webp` (105,526 bytes) and `ai-paid-media-v1.webp` (147,566 bytes),
both 1440x960. Prompt set: `services-image-prompts.md`. Existing Sharp installation
produced compressed derivatives; no new package was added. Images use Next Image,
responsive sizes, descriptive alt text and priority only for the hero.

Changed headline and unified the growth-brief conversion path, added first-sprint
deliverables, AI platform names, a separate paid-media section and mobile sticky
CTA. Name, email and context are optional; website remains required. Selected
organic/paid priority is included in the downloaded brief. No lead collection or
conversion uplift is claimed. Actual delivery destination remains pending.

`npm run check` passed all 19 tests, formatting, lint, types and builds in approved
execution on host Node 24.21.0. The sandboxed attempt hit the same three socket
EPERM failures, resolved by the approved rerun without weakening tests.
`node /tmp/fathom-landing-check.mjs` passed real Chromium image loading, five
platform names, paid-media content, single main/h1, index metadata, anchors,
keyboard skip/FAQ, empty-form rejection, website-only acceptance, selected-priority
file contents, no POST, no-JavaScript disabled submission and the new setup/login/
overview return to public home. No horizontal overflow at 1440, 390 and 320px.
Normal browsing had no runtime exceptions or failed requests. The intentional
no-JavaScript re-navigation again recorded one empty loadingFailed event separately.
Screenshots visually inspected; evidence: `/tmp/fathom-landing-IxHJoc/`.

No session, authorization, credential or database rules changed. Missing config
still cannot enter protected pages. Configured /setup-to-login and authenticated
workspace flows remain unverified without Supabase. Full accessibility acceptance,
actual paid campaigns and measured conversion improvement remain unverified.
`git diff --check` passed; previous unrelated workspace changes preserved.

## Calendly booking handoff

User supplied https://calendly.com/fathom040/30min and explicitly requested removing
the form. Removed the local brief component and its styles. Header, hero, engagement,
paid-media, contact and mobile CTAs link directly to that 30-minute event in a new
tab with noopener/noreferrer. Contact section explains the call agenda; no lead
form, download, embedded third-party script or automatic booking is introduced.
Verify exact hrefs, no remaining form, image loads, responsive layout and checks.

Calendly evidence: `npm run check` passed all 19 tests, lint, formatting, types and
production builds. Chromium verified no form remains, all six CTAs use the exact
supplied Calendly URL with safe new-tab attributes, and clicking opens that URL in
a new tab. No appointment was booked; external calendar availability and completion
were not verified. Generated images, keyboard FAQ/skip link, public redirects and
1440/390/320px overflow checks passed. No runtime exceptions or failed page requests.
Evidence: `/tmp/fathom-landing-OMefQR/`. `git diff --check` passed. This supersedes
the local-brief/download behavior and the earlier pending contact destination.

## Official platform marks

Status: in progress. Replace the platform strip's text-only treatment with original
marks sourced from the five vendors' own websites/CDNs. Preserve source colors,
aspect ratios and visual clear space; keep accessible platform names and the
research-surface context. No generated/redrawn logos, new dependencies, third-party
tracking, implied partnerships or authorization changes. Store assets locally and
record source URLs. Verify all five loads, mobile overflow and the existing checks.

## Motion and search metadata

Status: in progress. Add restrained section reveals and fine-pointer cursor accent,
retaining the native cursor. Honor reduced-motion and touch preferences; content
stays visible without JavaScript. Use IntersectionObserver and requestAnimationFrame
with cleanup, no animation library, no layout-shifting entrance effects.

Add homepage title/description, social previews, factual Organization/Service
JSON-LD and framework sitemap/robots. Canonical and sitemap origin must come from
an explicitly configured HTTPS FATHOM_SITE_URL; do not invent a domain or index
localhost. Keep root-layout noindex on client routes. No new analytics or tracking.
Verify metadata with/without origin, invalid origin handling, reduced-motion,
pointer behavior, logo load and overflow at desktop/mobile, npm run check.

## Public Vercel landing deployment

User explicitly authorizes Vercel deployment after completion, branded Fathom.
The connected account has one team (`plutaslab-hqs-projects`) and an existing
protected `fathom-site` project. Preserve that project's security and deployment.
Create a separate public `fathom` static landing project. Export an allowlisted copy
of the shared marketing source to avoid shipping auth, APIs, workers, credentials
or unrelated repository files. No Git push, paid domain purchase or provider setup.

Add a repeatable static-export script using installed Next/React, compressed local
images and original local fonts. Build canonical/sitemap using the actual assigned
production domain. Inspect exported files before upload, deploy via the authenticated
Vercel connector, verify public rendering/assets/booking and record actual URL and
status. No claimed launch of the full Phase One application. Existing workspace
remains accessible separately; public landing footer must have no broken app link.

### Official marks, motion and SEO evidence

Five original vendor-site assets are stored locally with provenance in
`apps/web/public/images/platforms/SOURCES.md`. No recreated logos or third-party
hotlinks are used. OpenAI app endpoints rejected automated downloads; the original
Blossom app icon was retrieved from the official developer site instead. A brand-
guidelines diagram was inspected and rejected, not shipped.

Added IntersectionObserver section reveals, requestAnimationFrame pointer accent
and scroll progress. Native cursor remains; touch/coarse pointers and reduced-
motion disable the accent, reduced-motion also skips reveals. Listeners/observers
and pending frames clean up. No-JavaScript content remains visible.

Homepage now has Organization/Service JSON-LD, Open Graph/Twitter metadata, a
Fathom favicon, robots exclusions and an origin-validated sitemap. No invented
address, reviews, ratings or performance claims. FATHOM_SITE_URL controls canonical
and absolute social URLs; invalid/credential-bearing/non-public origins fail with
safe errors. The verified Vercel origin is used in the static artifact.

Final `npm run check` passed all 22 tests, formatting, lint, strict types and builds
on host Node 24.21.0 outside the sandbox. Initial type errors in CSS-module narrowing
were fixed, not bypassed. Standalone export initially required explicit force-static
on robots/sitemap; the corrected export passed. The built-in SVG formatter required
its HTML parser; vendor SVGs were left unchanged.

Chromium checked original marks/image loading, hover response, scroll progress,
reduced-motion, touch-pointer hiding, no-JavaScript visibility, booking links,
metadata/schema and 1440/390/320px overflow. App evidence: `/tmp/fathom-landing-eQADp5/`.
Exact static-export evidence: `/tmp/fathom-landing-bXMhos/`. Intentional navigation
cancellations and no-JavaScript script blocking are recorded separately in those
results; they are not reported as normal asset failures. Screenshots inspected.

Exporter command: `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run build:landing`.
Only explicitly listed marketing source and public assets are copied; no auth,
API, worker, database, environment or source-map files are exported. Output has 51
files, 1,756,733 bytes. Manifest SHA-256:
`19a7415b6cb6d6fcf994ba141ef0867a78e083ddacfe093c27a15655396712aa`.
Generated build directories are ignored by Git, format and lint. The public footer
links to the approach section rather than a nonexistent standalone client login.

Upload integrity issue: chunked base64 initially contained intermediate padding;
the upload was rejected before deployment. Re-encoding at three-byte boundaries
fixed it, and all 51 assets uploaded with SHA1/size checks. Vercel production
creation: project `fathom` (`prj_z9prpg615TOd5SpAHesv5FotyIjo`), team
`team_gy8toq1g6qpDcpeyGsggzaG7`, deployment `dpl_HQJhdPk1eGXretRysUGqQy19yugh`.
Production readiness/public verification is recorded below once confirmed.

### Production result (3 November 2026)

Vercel connector confirmed production deployment `dpl_HQJhdPk1eGXretRysUGqQy19yugh`
READY and assigned https://fathom-lac.vercel.app . Project `fathom` has public
production access; existing protected `fathom-site` was not modified. Build from
a reviewed dirty working tree, base commit `3be77ee`; no commit or Git push claimed.
Only the inspected 51-file static artifact was deployed.

`node /tmp/fathom-live-check.mjs` passed against the actual public HTTPS URL in
Chromium: all seven marketing/platform images loaded; 1440/390/320px layouts had
no horizontal overflow; six exact Calendly CTAs open the correct event; keyboard
skip link and FAQ work; cursor/hover/progress, touch/reduced-motion and no-JavaScript
visibility checks passed. JSON-LD, Open Graph, the production canonical URL,
robots and one-URL sitemap matched the assigned domain. Workspace/API/env paths
returned 404 in the standalone deployment. No appointment was booked.
Live evidence and screenshots: `/tmp/fathom-landing-4GdVuj/`. No browser runtime
exceptions or non-intentional resource failures. One navigation-aborted request
and deliberately blocked no-JavaScript chunk are separately retained in results.
No server functions, provider credentials or monitoring integration were deployed;
this is verification of the public landing, not the Phase One application or
long-term uptime. Pinned Node 24.22.1 and full assistive-technology checks remain
unverified. `git diff --check` passed after evidence updates.

## Commerce positioning and baseline offer (11 November 2026)

Status: in progress. Apply the user's review while preserving the established
visual design, marks, motion and direct Calendly booking. Outcome: ecommerce
operators understand the first engagement, organic/paid options and concrete
implementation ownership. Supports the agency operating approach and CORE-007;
no change to Phase One software capabilities.

Use the existing commerce focus as the initial audience. Geography, narrower
product category, parent-brand relationship and numerical fees were not selected;
retain Fathom branding, scope each baseline to one agreed market/language and
state that a written quote precedes work. Do not create a free offer, fixed price,
customer logos, testimonials, pilot results or retrospective performance data.

Acceptance: hero names commerce and paid AI media; paid-media section appears
before the long service breakdown; baseline compares the brand and three agreed
competitors with dated questions/sources and a prioritized implementation plan.
Show a clearly labeled report structure, never fictional customer observations.
Explain fee scope, ad spend separation and the purpose of the discovery call.
Keep six direct booking CTAs and add a working internal baseline-scope link.

Steps: revise copy and section order; add baseline methodology preview; update
SEO copy consistently; run npm run check and the static landing export; verify
actual export and live page in Chromium at desktop/mobile sizes; upload only
reviewed static files to the existing public fathom project, verify READY and
production metadata/booking, record deployment and remaining evidence gaps.

### Positioning revision verification

The revised hero names ecommerce and paid AI media and leads into a baseline call.
The paid-media section is before the baseline and the detailed services. The
baseline preview is labeled “REPORT STRUCTURE — NOT A CLIENT RESULT”; it records
a proposed comparison and methodology, not measured customer data. Written quotes,
separate ad spend and implementation scope are explicit. No price/free offer or
parent organization was invented. Calendly and all existing visual assets remain.

`npm run check` passed formatting, lint, strict types, all 22 tests and production
builds on host Node 24.21.0. `FATHOM_SITE_URL=https://fathom-lac.vercel.app npm run
build:landing` passed the standalone export. `node /tmp/fathom-positioning-qa.mjs`
passed against that exact artifact at 1440/390/320px, with screenshots inspected:
`/tmp/fathom-positioning-JfEIld/`. Checks include the baseline/commercial copy,
section order, six exact booking links and actual Calendly tab, no form, seven
images, keyboard skip/FAQ, pointer/reduced-motion/touch, production SEO URLs and
absence of API/login/env routes. No runtime errors or unexpected resource failures;
the deliberate navigation cancellation is retained in results.

Inspected 51 static files totaling 1,787,617 bytes. No environment files, server
routes, source maps or provider credential markers were included. Artifact
manifest SHA-256: `51598d9debda801e9270ad12a5475e94b8591bbb91e4d2b045f6f7d4fa7c4181`.
All files uploaded; unchanged SHA-addressed assets reused. Production deployment
created in the existing project: `dpl_A2myDUwb7ov8k3EbMFFtfi1W7A1T`.

Vercel confirmed `dpl_A2myDUwb7ov8k3EbMFFtfi1W7A1T` READY on production with
https://fathom-lac.vercel.app assigned. The live run
`FATHOM_TEST_URL=https://fathom-lac.vercel.app node /tmp/fathom-positioning-qa.mjs`
passed the same checks at 1440/390/320px. Evidence: `/tmp/fathom-positioning-kstrCh/`.
No browser runtime errors or unexpected resource failures; a deliberately canceled
root navigation is recorded separately. No booking was submitted. `git diff --check`
passed. All original workspace changes and the separate protected project remain.

Remaining commercial evidence: authorized pilot brands and publishable results,
numerical fees/free-pilot policy, a narrower product vertical, target geography and
any Orelyn relationship. This revision does not invent those decisions or imply
that a report-structure preview constitutes customer proof. Full-app release gates
remain unchanged.
