# Website editorial refinement

Status: released; interactive browser review unverified

## Outcome and scope

The public Fathom site feels quiet, conversational and easy to browse, following
Jackson Alexander's sans-serif typography and the supplied Ragged Edge work rows.
Requirements WEB-REF-01–06 (user brief, not Marketing OS PRD features): new hero,
no arrow decorations, rounded buttons, preserved copy/images, AI platform marks
and Northern Quick Chip Auto Glass SEO/GEO reference, accessible scroll reveals.
No Marketing OS features, invented outcomes, certifications, new artwork or forms.

## Inspection and decisions

Read engineering standards, phase-1, commerce-studio-redesign, current website
components/styles/export verifier and installed Next client-component guidance.
Only apps/website UI/assets and this plan change; no API/auth/database boundaries.
Use existing licensed DM Sans as a close sans-serif alternative to the reference's
commercial Suisse Int'l. Do not copy its font files. Consolidate accumulated CSS.
Use server-rendered content and a small optional IntersectionObserver enhancement.
User supplies Northern Auto Glass as work; link with SEO/GEO scope, no invented
rankings, metrics or deliverables. Certification wording awaits exact credential;
use Shopify development meanwhile. Logos identify platforms, not partnerships.

## Acceptance and failure cases

All current copy except the hero, seven store destinations, original artwork,
booking, and secondary page retained. Text-left/image-right work rows, mobile
image-first stacking, clear 16px body text and rounded actions. No arrow glyphs.
Named AI marks load locally. Northern Auto Glass appears on both GEO surfaces.
Motion runs once; reduced-motion, unavailable APIs and disabled JS retain fully
visible usable content. Keyboard focus cancels animation on the focused row.
No horizontal page overflow at mobile, tablet or desktop widths.

## Ordered implementation

1. Inspect references and source; record exact content and asset boundaries.
2. Add platform marks and factual project reference; simplify typography/layout.
3. Add optional reveal enhancement and preserve mobile/keyboard navigation.
4. Run format/lint/types/tests/build/export checks, inspect diff, publish to the
   existing Fathom Vercel production project and verify public responses.

## Verification and rollout

Commands: npm run format:check; npm run lint;
npm run typecheck --workspace=@fathom/website;
npm run test --workspace=@fathom/website; npm run build:website;
npm run verify --workspace=@fathom/website; git diff --check.
Browser unavailable: in-app browser absent; Chrome creation failed before loading.
Do not claim visual/interactive checks unless a supported browser becomes usable.
Rollback: prior Vercel production dpl_r1fWk8ueuHvLGtEBQJPk1aGg34b2.

## Release evidence (23 November 2026)

Passed: `npm run format:check`, `npm run lint`,
`npm run typecheck --workspace=@fathom/website`,
`npm run test --workspace=@fathom/website` (6 tests), `npm run build:website`,
`npm run verify --workspace=@fathom/website`, and `git diff --check`.
Runtime: Node 26.4.0 (repository requests Node 24); no dependency changes.
Four new isolated effect tests cover reduced motion, absent browser APIs,
nonintersecting/entering content, keyboard focus cancellation, changed motion
preference and listener cleanup. These are not interactive browser tests.
Rendered export asserts eight local platform marks, no arrow glyphs, Northern
Quick Chip Auto Glass links on both pages, all original artwork and seven stores,
booking, dimensions/loading, internal anchors and one H1 per page. All 59 existing
homepage copy blocks match the previous release, excluding the requested hero.
React review: one optional client effect, static content remains server-rendered,
no new dependencies, event listeners and animations cleaned up on unmount.

Production deployment `dpl_ETYdFJaVWejcerCcsWLdkV9VMvhW` is READY, with
`https://fathom-lac.vercel.app` assigned. Public homepage, AI-media page and OpenAI
logo responses exactly match the verified static build. Source remains in the
working tree; GitHub's earlier push issue is not resolved by this deployment.
Shopify certification remains unverified; shipped wording is Shopify development.
Browser reference creation failed; responsive visual, actual scroll timing and
interactive keyboard checks remain unverified. No screenshot evidence claimed.

## Hero and original-colour logo revision

User requests exact new two-paragraph hero copy, original brand-colour AI logos,
and removal of the Norwegian guestbook excerpt. Keep project artwork and links.
Use published colour variants from the existing pinned logo set, without invented
recolouring. Remove the excerpt component and unused styles; update metadata and
rendered assertions. Verify formatting, lint, build/types, six tests and export;
publish to the same project and compare production HTML/assets. No other scope.

Revision released as `dpl_7rNYN2vA4mK24W6LhRwVJ71sfUUm` (READY). Passed
`npm run lint`, `npm run format:check`, `npm run test --workspace=@fathom/website`
(6 tests), `npm run build:website` (including types),
`npm run verify --workspace=@fathom/website`, and `git diff --check`.
Export assertions now enforce the exact two hero paragraphs, removed guestbook
text and correct colour-variant paths. Original green ChatGPT icon is sourced
from Wikimedia Commons; six colour marks come from the pinned Lobe Icons set.
Grok keeps its original black mark. Both live HTML pages and ChatGPT/Claude SVGs
match the tested output byte-for-byte. Browser review remains unverified.
