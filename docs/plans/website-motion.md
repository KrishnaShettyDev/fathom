# Website motion

Status: released; interactive browser review unverified

## Outcome and scope

WEB-MOTION-01–05 (user brief): quiet looping glass/fade wordmark, ambient light,
contextual cursor, coordinated work reveals and scroll-responsive artwork.
Keep current content, imagery, layout, booking and platform colours. Interpret
collaborative animations as coordinated motion within the work presentation;
no fabricated live collaborators, real-time service, tracking or new dependency.

## Inspection and decisions

Read standards, phase-1 and editorial-refinement plan; inspected website CSS,
header/footer, existing reveal effect/tests, layout and export verifier.
UI-only. Existing Next/React and native browser APIs suffice. One optional motion
controller coordinates pause/reduced-motion, pointer and visible work scenes.
Transform/opacity motion, bounded image drift, event-driven animation frames;
no scroll hijacking or continuous JavaScript loop while idle. Native cursor stays.

## Acceptance and failure cases

Slow legible wordmark sheen and low-contrast background movement. Desktop-only
work cursor follows the pointer; off on touch, blur, keyboard use and reduced
motion. Work text/artwork enter together with gentle staggering; small image
drift follows real scroll. Mobile keeps simple reveals. Persistent footer pause
control stops decoration/reveals/parallax (session-only, no storage). System
reduced motion wins. Hidden tabs stop work; observer/listener/frame cleanup on
unmount. No-JS content and logo remain readable, links work, no layout shift.

## Ordered implementation

1. Add motion controller, visible pause control and reduced-motion contract.
2. Add shared wordmark, ambient CSS and coordinated work attributes/reveals.
3. Test accessibility, cleanup and failure paths; build/export and inspect diff.
4. Publish verified static output to existing Vercel production and read back.

## Verification and rollout

Run npm run format:check; npm run lint; npm run test --workspace=@fathom/website;
npm run build:website (includes types); npm run verify --workspace=@fathom/website;
git diff --check. Attempt supported browser review; never claim absent results.
Previous release: dpl_7rNYN2vA4mK24W6LhRwVJ71sfUUm. No database/API changes.

## Results

Implemented: shared 12-second glass sheen wordmark, 24/30-second ambient hero
light loops, pointer-following glass work label, scroll drift bounded to the
smaller of 14px or 2.5% of image height, staggered 950ms work entry. Native cursor
and page scrolling retained. Pause control gates all motion; system reduced
motion overrides it. Touch devices skip cursor/drift; hidden pages cancel frames
and pause loops. No-JS output remains static and navigable. No new dependencies.

Passed: `npm run test --workspace=@fathom/website` (11 tests), `npm run lint`,
`npm run format:check`, `npm run build:website` (including TypeScript),
`npm run verify --workspace=@fathom/website`, `git diff --check`.
Tests cover pause/resume, reduced motion, missing APIs, keyboard focus, idle frame
termination, touch, bounded drift, hidden tabs and cleanup. Export checks confirm
both decorative wordmarks, six work scenes, pause control, preserved hero/copy,
colour logos, artwork, booking and SEO/GEO links. Initial export assertion counted
Next serialization alongside real DOM nodes; fixed the verifier to count parsed
HTML elements, then passed. No application check was suppressed.

Production deployment `dpl_BU52Kj7eXqVGUu2xfBmW5V1pn7wv` is READY at
https://fathom-lac.vercel.app/. Homepage, AI-media HTML and stylesheet match the
verified build byte-for-byte. Chrome tab creation again failed before navigation;
visual smoothness, actual device frame rates and interactive browser QA remain
unverified. Tests use isolated browser API doubles, not a real browser.
Source changes remain in the working tree. Earlier GitHub push failure remains
separate from the successful Vercel deployment. Node 26.4.0 used; repository
requests Node 24. No database, tenant, provider or real-time collaboration change.

## Visibility revision

User reports the motion, especially the logo, is too faint. Replace the mostly
invisible overlay cycle with a staggered letter entrance, a visible slow letter
lift/fade and a stronger moving glass highlight. Keep the wordmark accessible as
one label and both locations consistent. Increase work entry distance/duration,
scroll drift with safe image overscan, and ambient light visibility. No content,
artwork or booking changes. Preserve manual pause, reduced motion, hidden-tab
suspension and native cursor. Run existing 11 tests, format/lint/build/export,
then publish and verify new HTML/CSS. Browser visual QA remains unavailable unless
a supported session succeeds; do not infer smoothness from build success.

Visibility revision released as `dpl_Axv6vdi5vPVezCabQUjZ5mxS3eB3` (READY).
Logo now has a staggered 1-second entrance, a 6.5-second letter lift/fade and
brighter glass pass. Ambient loops shortened to 16/21 seconds with stronger
colour; work reveals use 44px/1200ms and 110ms stagger, drift is bounded to
28px or 5% of image height with 13% overscan. Existing pause/reduced-motion
and hidden-page handling retained. Passed all 11 tests, lint, formatting, build
with TypeScript, export verification and diff check. Export now checks the
14 decorative letters and two accessible wordmark labels. Public HTML/CSS
match build byte-for-byte. No new browser visual claim; previous limitation remains.

## Remove flicker and overlapping effects

User reports blinking images and clutter. Root cause in source: already visible
content receives a delayed animation beginning at 12% opacity, while image drift,
zoom and letter-wave effects compete. Remove all image opacity/reveal animations
and scroll parallax; retain only a subtle hover zoom. Animate text panels once,
with no opacity change or delay. Restore one stable wordmark with a single slow
low-contrast sheen; remove letter waves/entrances and pulsing footer bars. Reduce
ambient light strength and keep its opacity constant. Add regression assertions
that reveal keyframes cannot fade content and image-only sections are untouched.
Preserve all content, imagery, pause/reduced-motion and native navigation.

Flicker correction released: `dpl_MZbt5RudX97DCkYb75oM6WtrcijP`, READY.
All image-containing containers are excluded from reveal animations; only their
text panels move 16px/800ms with no delay or opacity change. Removed image scroll
transforms/overscan and letter entrance/wave effects. Stable wordmark plus one
10-second restrained sheen; ambient opacity constant, loops slower and lighter.
13 tests passed including new no-opacity/no-delay, untouched image-only panels,
and no image transforms/frames on scroll regressions. Lint, formatting, build
with types, export and diff checks passed. Public HTML/CSS match build.
Interactive visual verification remains unavailable; no Framer library added.

## Reference-led restrained motion

Outcome: match the reference's calm scrolling and deliberate hover response while
keeping Fathom's content and original artwork intact. Requirements WEB-MOTION
(user request; public marketing scope, no Marketing OS requirement changes).
Non-goals: copied loading screen, replacement imagery/video, repeated image fades,
new metrics, application features. Boundaries: website motion controller, reveals,
CSS and one pinned Lenis dependency. Reference source uses Lenis 1.2s scrolling,
650ms text fades and 500ms project hover; browser reference inspection failed.

Acceptance: images never fade/reveal on scroll; text fades once only when armed
below the viewport, never hides already visible text; initial hero moves gently;
logo responds on hover/focus over 850ms without a loop; no ambient looping;
wheel scrolling eases, touch stays native; pause/reduced motion/hidden tab destroy
smooth scrolling and restore native behaviour. Keyboard and anchors remain usable.
Failure cases: late hydration, fast scroll, missing APIs, hidden tabs, cleanup,
preference changes. No new content or imagery.

Steps: add guarded Lenis lifecycle; simplify logo/background and hover motion;
add safe text entry; test lifecycle and no-blink invariants; build/export and
attempt browser inspection; publish only website output and verify readback.
Commands: website tests, lint, format:check, build:website, website verify,
git diff --check. Visual review remains a separate gate from compilation.

Released as `dpl_F5ngRqHwQPDwBJynC1nkXfxLTZR1` (READY), production
https://fathom-lac.vercel.app/. Homepage, AI-media page and CSS match export bytes.
Pinned Lenis 1.3.27 to provide 1.2s eased wheel scrolling; touch, keyboard and
anchors remain native. Pause/reduced-motion/hidden-page cleanup destroys the
instance. Internal-link navigation stops residual inertia. Removed continuous
logo and ambient loops; logo hover/focus uses 850ms, project hover 500ms.
Text fades 650ms only when initially below-fold and still at the entry edge;
already visible text translates without opacity change. Motion initialization
waits for the preference controller to prevent hydration cancelling the entrance.

Passed: website tests (19), lint, format:check, build:website including TypeScript,
website verify, git diff --check. Initial new test double failed default-import
interop (2 tests); corrected its module shape, then all tests passed. Tests cover
late hydration, fast scroll, images, once-only entry and smooth-scroll lifecycle.
React review: client effects clean up, no scroll-driven React state, semantic
links and pause control preserved. Source and lockfile inspected; only Lenis was
added to dependencies. Browser creation still fails with timeoutMs tool error;
visual quality/frame pacing and interactive real-browser verification unverified.
Node 26.4.0 used against repository's requested Node 24; no checks bypassed.
