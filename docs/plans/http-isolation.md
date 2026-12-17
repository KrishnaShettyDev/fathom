# Authenticated HTTP isolation

Status: locally verified. Browser and live-provider acceptance remain separate.

## Outcome and scope

CORE-001/004, INT-009: exercise real authenticated web pages, report downloads,
owner exports and database RPC HTTP requests for two unrelated brands and a
revoked agency member. No provider configuration, browser automation or customer
records. Previously denied browser access remains untouched.

## Boundaries and decisions

Use real local Supabase OTP sessions. Create disposable principals, copy only
necessary identity fields to a fresh temporary application database, apply all
migrations and run a separate PostgREST container against it. A local test router
forwards auth to the existing local auth service and REST to the disposable one.
Run the actual production Next server on a separate ephemeral port. This tests
HTTP authorization, cookies and real RLS; it is not a browser/accessibility test.
Reuse installed container images; no service accounts or external provider calls.

## Acceptance and failure cases

Owner sees own report and export; unrelated identities cannot read or mutate it.
Agency can read the granted brand report, cannot use owner export, then loses
access with its existing session immediately after revocation. Record contents
never leak through denial/error responses. Every test-owned process, database,
container and auth principal is cleaned up on success or failure.

## Ordered steps and verification

1. Build disposable database/auth/HTTP harness and bounded cleanup.
2. Exercise allow/deny pages, downloads, exports and RPCs with actual sessions.
3. Add a repeatable script and CI job step after the production build.
4. Run npm run test:http, relevant existing checks and inspect the final diff.

Download error contract: both download endpoints return 401 for absent/invalid
sessions, 404 for inaccessible records, and 503 for auth or database outages.
Do not disguise service failures as missing records or force a needless login.
Add outage injection in the local forwarding harness and assert no private content
or cacheable error response escapes. This changes HTTP responses, not permissions.

## Verification evidence

The harness uses the production Next build, real local OTP cookies, a separate
PostgREST process, all application migrations and actual RLS. It tests own report
page/download, unrelated-brand denial, forged mutation via HTTP RPC, owner export
scoping, agency revocation with unchanged cookies and safe outage responses. Also
covers workspace-selector tampering and support expiry without forcing re-login.

The first run found a harness assumption mismatch: report download correctly
returned 401 rather than a redirect. The assertion now checks the documented API
contract. Inspection also found inconsistent auth/outage responses in owner
export; both download routes now distinguish 401, 404 and 503 with no-store errors and per-request trace IDs.

`npm run test:http` builds current connector/web code before running, so stale build
artifacts cannot silently validate older code. CI executes it after database and
worker checks. Cleanup attempts every test-owned resource even when another
cleanup fails, reports failures, and never prints local keys or connection strings.
This does not verify browser behavior, external providers or production recovery.

Final checks on Node 24.22.1: `npm run check` passed formatting, lint, types,
unit/lifecycle tests and production builds. `npm run test:http` passed every HTTP
case after rebuilding current code. `git diff --check` passed. Test-owned databases,
REST containers and auth principals were checked for cleanup after the run.

Download failure trace verification also passed: every tested 503 response carries
an ID matching a structured server event containing only route, stage, event name
and request ID. No local publishable/service-role credential appeared in captured
web logs. Full log buffers stay in test memory and are never printed or saved.

## Knowledge and opportunity follow-up (28 October 2026)

Status: implemented; HTTP execution blocked locally. Extend CORE-001/002/004/005 and INT-002/005/008 verification
to fact provenance and evidence-backed opportunities. Reuse the disposable HTTP
harness, existing RPCs, production pages and current RLS. No schema, provider,
billing, deletion or browser changes. Fixtures remain inside the isolated test.

Acceptance: owner creates and approves a fact, creates an opportunity from its
exact approved version and reads persisted comments. Duplicate creation requests
return the same records. Unrelated tenants cannot read details or comment; an
analyst cannot approve facts; stale fact review fails. Workspace selector tampering
and revoked sessions cannot expose either detail page or permit new comments.

Ordered steps: inspect RPC permissions and detail queries; add HTTP allow/deny
and version tests; run `npm run test:http` and `npm run check`; inspect
`git diff --check` and record results. Browser, live-provider and remaining
workflow coverage stay separate release gates. No migration or rollout needed.

Follow-up evidence: `npm ci --fetch-retries=0 --fetch-timeout=15000` installed
dependencies after the sandboxed install failed DNS resolution. Formatting and
`npm run check` passed outside the sandbox (all 13 existing tests, lint, types and
production builds). The initial sandboxed check failed three socket-binding tests
with EPERM; those passed in the approved rerun. `node --check scripts/test-http.mjs`
and `git diff --check` passed. Runtime is Node 24.21.0, below the required
24.22.1; pinned-runtime verification remains outstanding.

`npm run test:http` built successfully but failed during local Supabase discovery.
An approved `node scripts/test-http.mjs` rerun failed at the same prerequisite;
`docker info --format '{{.ServerVersion}}'` reported command not found. None of
the new HTTP assertions ran. Run the harness with local Supabase/Docker and the
pinned Node runtime before marking this extension locally verified. Agency
opportunity permission is explicitly granted and successfully exercised before
revocation is tested; knowledge approval remains denied independently.

## Local prerequisite diagnostics follow-up

Status: diagnostics locally verified; HTTP workflow execution remains blocked.
Supports the CORE-001/004 verification gates by making an
unavailable test environment explicit before a production build or fixture setup.
Inspect `.nvmrc`, package scripts and the existing credential-withholding harness.
Add a read-only preflight for the pinned Node runtime, installed local Supabase
CLI, Docker client/daemon and running local stack. Report fixed remediation text;
never print captured Docker/Supabase output, which can contain credentials.
Do not install or start services, contact hosted projects, alter schemas or change
permissions. Keep the existing harness and all its assertions mandatory.

Acceptance: missing runtime/tools/daemon/stack fail with actionable messages before
build; ready prerequisites permit the existing build and harness. Time-bound child
commands and test failure paths, including secret-bearing command output. Verify
with `node --test scripts/local-test-preflight.test.mjs`, `npm run test:http`,
`npm run check`, and `git diff --check`. Full HTTP execution still needs Docker.

Diagnostic evidence: six tests passed via
`node --test scripts/local-test-preflight.test.mjs`. `npm run test:http` now exits
before building, with the expected Node and missing-Docker remediation messages.
`npm run check` passed formatting, lint, types, all 19 tests and production builds
in an approved execution outside the sandbox. `node --check
scripts/local-test-preflight.mjs` and `git diff --check` passed. Host Node remains
24.21.0; no pinned-runtime or successful live-stack preflight is claimed. The ready
and failure branches use isolated command results in tests, not a replacement for
the real HTTP/RLS harness. Existing unverified workflow assertions remain intact.

Local runtime prerequisites were checked against the official setup guide:
https://supabase.com/docs/guides/local-development/cli/getting-started .
The harness specifically needs Docker because it creates disposable databases
and PostgREST containers; native Supabase services alone cannot satisfy it.

## Browser smoke evidence (28 October 2026)

The user explicitly authorized browser testing after the earlier browser denial.
Ran `node /tmp/fathom-browser-check.mjs` in an approved execution: actual production
Next server plus installed Chromium headless shell 1243, controlled through CDP.
Visited `/`, `/login`, `/setup`, `/knowledge`, `/opportunities`, `/reports`,
`/catalogue`, `/analytics`, `/visibility`, `/audit`, `/connections`, `/team`,
`/agency`, `/settings`, `/support`, `/claims`, `/invitations` and
`/staff-invitations`. All 18 visits displayed `/setup` because neither Supabase
runtime variable nor a web `.env.local` is configured. This verifies only the
unconfigured setup gate, not the authenticated pages behind those routes.

`/api/health` returned 200 with web status ok. No uncaught runtime exceptions or
failed network requests were recorded. Setup rendered one main landmark and one
h1 without horizontal overflow at 1440x1000 and 390x844. Desktop/mobile screenshots
were visually inspected. Tab testing found no interactive controls on setup;
keyboard workflow accessibility, contrast and assistive technology remain untested.

Temporary evidence: `/tmp/fathom-browser-QUieGI/results.json`, `desktop.png` and
`mobile.png` in the same directory. Test-owned browser/server processes were
terminated. No app records, sessions, provider connections or fake business data
were created. Host runtime remains Node 24.21.0. Authenticated browser acceptance
requires a configured migrated Supabase instance and test identities; local Docker
is still missing. No complete-workflow or release-readiness claim is made.
