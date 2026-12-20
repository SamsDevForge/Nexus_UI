# NEXUS AI Progress

Live Today reads the authenticated profile and saved places. Onboarding and Today
support an optional local college start, explicit town lookup, precise coordinates
and straight-line distance. Existing users can finish setup directly on Today.

## Current phase

Phases 0 through 5 retain their recorded acceptance. The Phase 6 foundation
and motion branches are reconciled on `codex/nexus-phase6-reconciliation`.
Cloud acceptance remains open: the saved private Site is unavailable through
the current connection and the owner reports lost credentials. Historical
reports do not establish current deployment availability. Under renewed owner
authorization (D-035), an isolated public-context development preview is now
implemented. Neither Phase 6 nor full Phase 7 cloud acceptance is claimed.

PR #2 is merged into its reconciliation development base at `f589f617`.
The owner explicitly requested the next phase: Phase 8 notification development
is implemented on `codex/nexus-notifications` under D-037. Earlier cloud gates
and full Phase 8 deployed/device acceptance remain open.

PR #3 is merged into the reconciliation development base at `1a5b3de`.
Phase 9 Calendar/timetable development was completed on `codex/nexus-calendar`
under the owner's explicit request (D-038). Real calendar OAuth, provider webhook
and deployed acceptance remain open. No replacement Site has been created.

PR #4 is merged at `61779bc4`. Under the owner's request (D-039), Phase 10
Email is developed on `codex/nexus-email`. Existing deployment, Calendar and
push-device acceptance gates remain open. No real mailbox was accessed.

PR #5 is merged at `dd576dbe`. The owner requested a UI improvement pass rather
than the next integration. `codex/nexus-ui-refinement` implements D-040; Phase 11
was unstarted at that handoff and earlier cloud/provider gates remain open.

PR #6 is merged at `e5665d11`. Under the owner's request (D-041), Phase 11
Notion/Teams development is implemented on `codex/nexus-notion-teams`.
Real provider registration, consent, webhook delivery, note writes and deployed
acceptance remain open. Optional Drive and Phase 12 are not implemented.

## Phase 11 development — Selected sources and approved notes

- New responsive Sources & notes workspace with permission-aware source excerpts,
  deterministic class/meeting templates, editable versioned previews, explicit
  note approval and visible uncertain/conflict outcomes. Mobile More includes it.
- Separate Notion REST OAuth and Teams organizations-only PKCE consent. Metadata
  discovery does not ingest content until selection. Teams is read-only, with
  organization-wide delegated scope clearly explained before consent.
- Six encrypted owner-bound collaboration tables, migration, dedicated bounded
  polling worker, conditional leases, source expiry, generation/revocation guards,
  HMAC-verified Notion invalidation and protected manual webhook bootstrap.
- Notion create/append and managed-paragraph update workflows with serialized
  revision claims, evidence revalidation, audit records and external edit/move
  preflight checks. Uncertain writes are not automatically resent.
- Fictional adapters remain screen-local. Existing Knowledge/Notes/Connections
  and Activity prototypes remain distinct; no LLM, RAG or unified-search claim.
- Desktop/laptop/mobile reading, preview and permission layouts were inspected
  with the locked cube preserved. Final static checks, full tests, production
  builds and PostgreSQL CI evidence are recorded in the phase PR.
- Setup, API contracts, bounds and open acceptance:
  [PHASE_11_COLLABORATION.md](PHASE_11_COLLABORATION.md).
- Next: Phase 12 n8n orchestration layer; not started in this branch.

## UI refinement — 21 November 2026

- Shared Calendar/Mail/Notifications/Commute workspace headers, mode notices,
  reading surfaces, spacing and primary actions; schedule-first wide layout.
- Single-row mobile dock plus complete native More navigation and account
  controls. Measured dock height reduced from 104 to 64px. Keyboard/Escape/focus
  behavior, touch targets and Quick Capture spacing are checked in the browser.
- Discoverable Calendar add action and an on-demand event editor with focus and
  safe-close handling. Mail review retains evidence/corrections with a clearer
  selected-message and save-action hierarchy.
- Desktop/laptop/mobile screenshots compare matching populated, empty and
  disconnected states. Locked cube and landing sources remain unchanged.
- Local validation: TypeScript, ESLint and 82 frontend tests pass. Ten existing
  browser regressions and two new desktop/mobile UI cases pass. Production builds
  and full remote CI are verified before handoff; final evidence belongs to the
  UI PR. No backend service or provider authority is changed.
- Audit and reproduction: [UI_AUDIT_2026-11-21.md](UI_AUDIT_2026-11-21.md).

## Phase 10 development — Email review

- Responsive `/app/mail` review queue with importance filters, source evidence,
  attachment metadata, editable/dismissible suggestions, source-change warnings,
  revision-checked saves and protection against losing unsaved edits.
- Separate Gmail/Outlook read-only OAuth with PKCE, one-use owner-bound consent,
  encrypted credentials and fixed provider/callback URLs. Sign-in and Calendar
  do not imply mail consent. Gmail evidence links select the consented account.
- Dedicated encrypted mail schema and worker: up to 50 Inbox messages/source
  from the previous 14 days, five-minute polling, conditional leases, bounded
  reads, expiry cleanup, snapshot retention on failure and revocation guards.
- Conservative English/ISO-date extraction; ambiguous dates remain unresolved.
  No full message bodies, attachment bytes, model calls, send/mark-read operations,
  automatic tasks or Calendar writes. Existing daily mocks remain distinct.
- Default examples are fictional, screen-local and reset on reload. Real mailbox
  consent, deployed processing and production privacy operation remain unverified.
- Local validation: 82 frontend tests, 85 backend tests, ten desktop/mobile
  browser checks, TypeScript, ESLint, Ruff and strict MyPy pass. Next and retained
  Sites Worker production builds pass. Layouts were visually inspected with the
  unchanged cube. Three real PostgreSQL concurrency cases run separately in CI;
  final remote results belong to the phase PR.
- Setup, limits, API and remaining gates: [PHASE_10_EMAIL.md](PHASE_10_EMAIL.md).
- Next: Phase 11 Notion and Microsoft Teams; not started in this branch.

## Phase 9 development — Calendar and timetable

- Dedicated responsive `/app/calendar` agenda with source/date filters,
  source freshness, stale/error/reconnect states, conflict/preparation warnings,
  manual creation/edit/removal and NEXUS-only buffer controls.
- Owned manual events, atomic named ICS copies and weekly timetables; bounded
  recurrence expansion, exclusive all-day dates and explicit timezone policies.
- Separate read-only Google primary / Outlook default Calendar OAuth consent,
  Authlib PKCE, one-use owner-bound state, encrypted tokens/verifiers/cursors,
  fixed callback/provider URLs and query/log redaction boundaries.
- PostgreSQL/Alembic calendar schema, an explicit worker, conditional leases,
  paginated initial/incremental reads, cursor recovery, daily window refresh,
  verified webhook scheduling/renewal and polling fallback. Failed snapshots
  preserve last confirmed data; revocation invalidates in-flight persistence.
- No real provider requests or new cloud identities during verification. Default
  screen-local samples reset on reload; imports/consent require configured live
  accounts. Existing other daily screens and general connection controls remain
  mocked. Notification briefs do not consult calendar copies and disclose this.
- Local validation: 80 frontend tests, 71 backend tests, eight desktop/mobile
  browser checks, strict types, linters and both Next/Sites builds pass. Calendar
  layouts were visually inspected with the unchanged cube. Two PostgreSQL
  concurrency cases run separately in CI; final remote results belong to the PR.
- Details, setup, API and acceptance limits: [PHASE_09_CALENDAR.md](PHASE_09_CALENDAR.md).
- Phase 9 handoff led to the Phase 10 development recorded above.

## Phase 8 development — notifications and jobs

- Opt-in morning/evening schedules, quiet hours and responsive notification
  inbox/history UI with explicit sample/live boundaries.
- Readable notification heading over the cube; mobile navigation retains
  44-pixel touch targets as routes wrap, with Quick Capture above the nav.
- Authenticated owner-scoped preference, inbox/read, test and device APIs.
- Alembic migration, durable notification and encrypted-device push outbox,
  separate 30-second worker, per-user locks/conditional claims, deduplication,
  cooldown, expiry, privacy/channel checks and uncertain-send suppression.
- Briefs explain only owned, saved local event drafts; no external calendar or
  model was consulted. Lock-screen text contains no private event content.
- Firebase JS 13.4/Admin 7.5 Installation ID registration/sending foundation,
  opt-in service worker, expiry/tag handling, browser revocation and bounded
  sign-out cleanup. No actual external push is sent during verification.
- Local checks include a real worker subprocess delivering one explainable
  scheduled brief, migration upgrade/downgrade/model comparison and encrypted
  routing identifiers. PostgreSQL concurrency is separately checked in CI.
- Validation: 77 frontend tests and 53 local backend tests pass; one PostgreSQL
  concurrency case also passed in CI (54 backend tests total). Typecheck,
  ESLint, Ruff and strict MyPy pass.
  Six desktop/mobile browser cases pass, with explicit additional mobile
  touch-target/Quick Capture spacing checks. Notification layouts were visually
  inspected with the unchanged cube; Next and Sites/Worker builds pass. Runtime
  dependency audit remains clear; the previously documented 11 tooling findings
  remain. No real Firebase sign-in or device push receipt is claimed.
- Account changes reset the notification workspace; an account change during
  browser registration blocks attaching that in-flight registration to another user.
- Setup, API contracts and acceptance limits: [`PHASE_08_NOTIFICATIONS.md`](PHASE_08_NOTIFICATIONS.md).

## Public-context development preview — 20 November 2026

- `/app/context`: responsive, keyboard-accessible commute planner using explicit
  inputs, real place search, endpoint forecasts and optional OSRM driving estimates.
- Deterministic UTC preparation/departure/arrival calculations, elapsed-time
  warnings, explicit route fallback, complete hourly coverage checks, source
  attribution, retrieval timestamps, stale-plan warning and manual refresh.
- FastAPI schemas and provider adapter with bounded cache/deduplication,
  timeouts, disabled-by-default feature gate and production Firebase verification.
- Same-origin Next bridge; server-only backend binding in the Worker runtime.
- Other daily screens retain sample data. No provider calendar write,
  notification, background tracking, model or automatic action is introduced.
- Setup, API contracts, provider terms, verification and remaining work:
  [`PUBLIC_CONTEXT_PREVIEW.md`](PUBLIC_CONTEXT_PREVIEW.md).
- Validation: 73 frontend tests, 33 backend tests and four desktop/mobile browser
  checks pass; typecheck, ESLint, Ruff and strict MyPy pass. Live-provider smoke
  verification returned geocoding, a real driving estimate and both endpoint
  forecasts. Next and Sites/Worker production builds pass independently. The
  cube hash checks remain unchanged. Desktop/mobile result layouts were visually
  inspected; the retained Sites build still reports its existing chunk warning.
- Linux CI separates functional API checks from software WebGL using the
  existing Focus-mode cookie. Cube-enabled desktop/mobile layouts are inspected
  locally and locked cube hashes remain tested. Browser setup warms the planner
  route and checks real bridge responses before UI assertions; individual
  assertion timeouts remain bounded. Remote validation is rerun after adjustment.
  The browser job uses preinstalled Chrome on a pinned Ubuntu 24.04 runner to
  avoid a stalled apt/browser installer, with a ten-minute job limit.
- Compatible framework/security patches applied under D-036. The final runtime
  dependency audit reports zero findings. Eleven development/tooling advisories
  remain in the retained vinext/Cloudflare/Vite stack; no forced major tooling
  migration or security-complete hosted-release claim is made.

## Completed

- Product blueprint
- Complete phase roadmap
- Information architecture
- Design system direction
- Technical architecture
- Connection strategy
- AI, RAG, memory, and agent design
- Security and permission model
- UI improvement playbook
- Codex workflow
- Complete feature matrix
- Acceptance gates
- First implementation prompt
- Existing Next.js and React Three Fiber landing page preserved
- User-supplied SVG mark integrated while keeping the NEXUS AI wordmark as text
- Shared product-mode colour, type, spacing, radius, elevation, and motion tokens
- High-transparency dark-glass product theme with the landing page’s obsidian
  WebGL cube behind the interface and a static reduced-motion fallback
- Depth-tiered glass with sharper low-blur content surfaces and stronger
  localized blur on buttons, chips, and inset decision elements
- Primary Today interaction surface refined as a restrained hybrid of liquid
  glass, dark glassmorphism, and soft neumorphic elevation
- Snooze and Dismiss now use compact outlined glass controls that stay close to
  their text width on desktop and narrow layouts
- Desktop product shell with grouped daily and system-control navigation
- Collapsible desktop sidebar with accessible compact labels and liquid-glass
  hover capsules for navigation destinations
- Decorative secondary spinning squircle removed so the landing cube remains
  the only animated background object in product mode
- Cinematic Three.js modules are isolated to browser-only loading so Cloudflare
  Workers can render production requests without evaluating WebGL dependencies
  in global scope
- Narrow-width context bar and five-destination bottom navigation
- Label-first daily navigation with short purpose cues instead of sequence
  numbers, plus a dedicated Technicals utility beside the account area
- Provider-neutral TypeScript contracts and `TodayService` boundary
- Deterministic mock adapter with ten named Today scenarios
- Today screen with one dominant insight, evidence, confidence, freshness,
  authority, next-event timing, timeline, deadline risk, prepared assets, and
  lower-priority signals
- Working Why, snooze, dismiss, approval, success, retry, and prototype-state
  interactions
- Prototype-state controls and mocked/live boundaries consolidated under
  `/app/technicals` so the Today screen remains user-focused
- Unbounded display typography for the Today greeting, Anybody
  ExtraExpanded Black Italic for the primary recommendation, and a Druk
  Wide-style treatment for the dominant departure time
- Loading, first-use, populated, stale, permission-denied, offline,
  recoverable-error, and reduced-motion states
- Typecheck, lint, fixture tests, and production build scripts
- Complete interactive `/app/timeline` experience with three-day navigation,
  current-time marker, type filters, detail reasoning, and deterministic
  accept, reject, and reschedule outcomes
- Complete interactive `/app/insights` experience with a ranked primary
  recommendation, lower-priority stream, lifecycle and category filters,
  evidence, feedback, snooze, dismiss, and approval states
- Complete interactive `/app/nexus` workspace with current context, history,
  five scripted conversations, evidence, prepared action preview, required
  authority, recorded mock tool result, failure, and retry
- Complete interactive `/app/knowledge` experience with source categories,
  source health, recent and related material, permission boundaries, evidence
  excerpts, document previews, and routes to Nexus Notes and Search
- Complete interactive `/app/notes` Nexus Notes experience with grouped drafts, review
  states, citations, action items, unresolved questions, local editing,
  review, regeneration, preparation approval, and manual internal notes
- Complete `/app/search` experience with recent searches, type and source
  filters, grouped results, restricted results, offline local results, and
  keyboard navigation
- Global focus-trapped `Ctrl/Cmd + K` search with focus restoration and
  deterministic keyboard result opening
- Canonical Phase 2 TypeScript contracts plus `TimelineService`,
  `InsightsService`, `NexusService`, `KnowledgeService`, `NotesService`, and
  `SearchService` boundaries with isolated deterministic fixtures
- Shared scenario query preserved across core navigation and coherent
  deadline-risk content across Today, Timeline, Insights, NEXUS, Knowledge,
  Nexus Notes, and Search
- `/app/technicals` extended with all Phase 2 service boundaries and scenario
  routes
- Desktop visual verification at 1440 × 900 for all six Phase 2 routes and
  narrow verification around 390 × 844 for Timeline, NEXUS, Knowledge, and
  global search
- Phase 2 contract, route, scenario-consistency, interaction, offline,
  permission, failure, and reduced-motion tests
- Complete interactive `/app/automations` experience with a global policy
  kill switch, active, paused, draft, blocked, and attention states, reviewed
  templates, a structured custom editor, safe authority changes, duplicate,
  pause/resume, deterministic dry-runs, trace review, run history, recovery,
  and confirmed deletion
- Complete interactive `/app/connections` experience with provider identity,
  capability and purpose review, health, freshness, retention, dependent
  features and automations, mock setup, resync, reconnect, capability
  reduction, disconnect impact preview, and confirmed disconnect
- Complete nested `/app/settings/permissions` Permission Centre separating
  provider capability, read purpose, normalized-data retention, future model
  use, notification permission, and action authority, with global observation
  pause, automation kill switch, history, revocation impact, confirmation, and
  conservative restoration
- Complete interactive `/app/memory` experience separating user-stated facts,
  inferred routines, preferences, places, people, and working memory, with
  origin, evidence, confidence, sensitivity, verification, expiry, dependent
  features, confirmation, correction, persistence, inference lock, deletion
  impact, and restoration
- Complete interactive `/app/activity` audit experience with chronological date
  grouping, search, event/source/authority/outcome filters, actor, evidence,
  required and granted authority, recorded result, recoverable retry,
  reversible action state, related-control links, expandable technical detail,
  and deterministic filtered export
- Complete interactive `/app/settings` experience for profile and timezone,
  important places and travel mode, notification channels and style, quiet
  hours and brief schedules, personalization, global privacy controls,
  retention and model-use defaults, accessibility, notification preview,
  deterministic export, source-derived deletion, and account deletion review
- Canonical Phase 3 contracts plus `AutomationService`, `ConnectionService`,
  `PermissionService`, `MemoryService`, `ActivityService`, and
  `SettingsService` boundaries with isolated fixtures and shared deterministic
  session state
- Shared Phase 3 scenarios for partial connections and privacy pause added to
  the existing first-use, loading, normal, stale, denied, offline, failed, and
  reduced-motion system
- Calendar permission revocation coherently denies the Calendar connection,
  blocks dependent automations, conflicts dependent memory, and records
  Activity; global automation pause and memory corrections likewise remain
  coherent across service boundaries
- Global Ctrl/Cmd+K search now navigates to all Phase 3 control destinations,
  the Permission Centre, notification preferences, privacy, export, and
  deletion settings
- `/app/technicals` extended with Phase 3 provider-neutral boundaries,
  deterministic mock/live limits, scenario coverage, six permission
  dimensions, and action-safety policy
- Phase 3 validation passed: TypeScript, ESLint, 27 deterministic tests,
  Next.js production build, and `git diff --check`
- Shared top-bar Focus mode can remove the cube and halo from the render tree,
  persists on the device, and restores the unchanged locked cube when disabled
- Confidence values now use high-contrast glass readouts; shared states,
  search, prepared assets, source filters, and Knowledge material use custom
  NEXUS geometry glyphs; the sidebar logo tile and navigation-hover clipping
  have been removed
- Knowledge uses the supplied Google Drive and Notion vectors wherever those
  providers are identified; internal notes and prepared packs use redesigned
  NEXUS-native marks across list, related-material, and preview contexts
- The supplied transparent cube logo now renders at its natural proportions
  without cover cropping, zoom transforms, blend modes, or a background tile
- Native notes are branded Nexus Notes and use the supplied stacked-network
  logo in their page identity, Knowledge sources, and search results
- Supplied transfer, email, and file vectors now replace improvised object
  glyphs; downloads use the transfer mark directly and uploads use its
  180-degree orientation
- Nexus Notes collection headings use the supplied bookmarked-folder mark,
  while individual note and file identities remain distinct
- The supplied icon base is normalized behind one typed registry; date-state
  marks now identify Today and Timeline states, calendar search marks identify
  event results, and matching save and code-sandbox marks replace improvised
  controls without forcing unused provider or platform assets into the UI
- Canonical Phase 4 state dimensions separate data availability, source
  health, intelligence availability, action lifecycle, and
  onboarding/configuration instead of expanding one monolithic view-state
  union
- Deterministic scenarios now cover first use, no connections, partial
  connections, loading, configured empty, regional error, rate limiting,
  stale source, revoked permission, offline, degraded AI, pending action,
  running action, recorded success, and recoverable action failure
- Every existing product experience has an explicit route-to-state
  applicability record with implemented cells, responsible mock boundary,
  recovery interaction, and a reason for intentionally non-applicable states
- `/app/technicals` now displays the development-only Phase 4 state coverage
  matrix and links each applicable cell to its deterministic scenario
- Persistent Quick Capture launcher added to the authenticated product shell
  using `public/icons/nexus-notepad.svg`, with a compact desktop panel and a
  safe-area-aware narrow bottom sheet
- Quick Capture accepts manually pasted plain text and an optional source
  label, then prepares either an editable Nexus Note or an editable event
- Manual notes are previewed and created through `NotesService`; events use
  deterministic unambiguous extraction, Settings timezone, explicit preview
  and confirmation, and `TimelineService`
- Ambiguous numeric dates and missing scheduling fields are never guessed;
  validation keeps them editable and blocks confirmation until corrected
- Captured items carry manual-paste provenance, appear immediately in Nexus
  Notes or Timeline, and create human-readable `ActivityService` entries
- Quick Capture remains useful with no connections or degraded AI, preserves
  editable previews offline without claiming durable results, respects revoked
  event authority, protects unsaved drafts, traps and restores focus, and
  honours reduced motion
- Phase 4 validation passed: TypeScript, ESLint, 45 deterministic tests, Next.js
  production build, Sites/vinext production build, and `git diff --check`
- Production-preview browser verification covered every product route at
  1024 × 768, the approved Today layout and Quick Capture at 1440 × 900, and
  the 390 × 844 narrow layout. Every canonical Phase 4 state was exercised on
  at least one applicable route; all checked viewports had no horizontal
  overflow and the browser console remained error-free.
- Quick Capture browser verification covered launcher focus restoration,
  unsaved-draft confirmation, note preview/save and Nexus Notes provenance,
  editable event extraction, explicit event confirmation, and the recorded
  Timeline result.
- Phase 5 completed the rendered responsive audit for every public and product
  route at 1440 x 900 and 390 x 844, plus the high-risk route set at
  1280 x 800, 1024 x 768, and 768 x 1024. Populated and relevant non-ideal
  states retained their hierarchy and had no document-level horizontal
  overflow.
- Product-shell skip navigation, client-route focus handoff, and accessible
  non-canvas system-state text now keep the experience usable without relying
  on the locked cube.
- Quick Capture keeps editor focus while typing and moves focus predictably
  across draft, review, success, and failure stages.
- Global search now exposes complete combobox/listbox relationships, active
  option state, result-count announcements, and a named close control while
  preserving the existing Ctrl/Cmd+K workflow.
- Targeted mobile-only sizing brings shared header, command, content-action,
  filter, and state-matrix controls to the approximate 44 x 44 px touch
  target without restyling the approved layouts.
- Phase 5 motion review introduced no new animation. Existing reduced-motion
  media paths and the deterministic reduced-motion scenario preserve
  navigation, dialogs, command search, Quick Capture, outcomes, and recovery.
- The Phase 5 performance budget passed: shared and route JavaScript chunks are
  unchanged, shared CSS grew about 0.8%, no dependency was added, and the
  existing lazy Three.js warning remains isolated behind the locked cube
  loading boundary.
- Phase 5 validation passed: TypeScript, ESLint, 52 deterministic tests,
  Next.js production build, Sites/vinext production build, `git diff --check`,
  rendered keyboard/responsive/state verification, and an error-free browser
  console and hydration audit.
- Visible overflow regions now share a site-wide liquid-glass scrollbar with a
  mostly transparent blurred track, a translucent frosted pearl-blue thumb,
  hover and active feedback, hidden native arrow buttons, and a
  platform-native forced-colour fallback. Browsers that do not blur scrollbar
  pseudo-elements retain the same transparent refracted treatment.
  Intentionally concealed navigation and filter rails remain unchanged.
- The refined shared scrollbar enhancement passed TypeScript, ESLint, 52
  deterministic tests, the Next.js production build, the Sites/vinext
  production build, rendered Quick Capture inspection with computed blur and
  transparency checks, and browser diagnostics.
- The landing hero now presents a prominent “Enter NEXUS” liquid-glass action
  that opens `/app/today`, while the prior subtle preview presentation is hidden
  and the locked cube module remains byte-for-byte unchanged.
- The landing entry enhancement passed TypeScript, ESLint, 52 deterministic
  tests, both production builds, rendered landing inspection, keyboard naming,
  and direct navigation into Today.
- Phase 6 added a Firebase-backed identity adapter behind a provider-neutral
  principal, protected product routes in `phase6-live` mode, first-login user
  upsert, a five-step onboarding flow, and sign-out while preserving the
  deterministic mock runtime.
- A FastAPI service now owns authenticated profile, preference, place, manual
  capture, and Activity endpoints. PostgreSQL persistence is defined by typed
  SQLAlchemy models and Alembic revision
  `20260728_0001_phase6_foundation`; readiness checks the database and
  production configuration fails closed.
- Durable live adapters now replace only Phase 6 settings, Activity, Nexus Note
  capture, and local event-draft capture. Idempotency, ownership isolation,
  correction, deletion, timezone validation, overnight quiet hours, bounded
  auth retry, exact-origin CORS, and audit redaction have automated coverage.
- The product-owner Teams SVG was sanitized and registered at
  `public/icons/microsoft-teams.svg` without adding Microsoft Graph behavior.
- Local Phase 6 validation passes 61 frontend tests, 14 backend tests,
  TypeScript, ESLint, Ruff, strict MyPy, Next.js and Sites production builds,
  and an Alembic upgrade/current check against an isolated database. Responsive
  visual inspection covered sign-in and onboarding at 1440 x 900 and
  390 x 844 with no horizontal overflow.
- The 2026-07-28 cloud acceptance attempt re-ran the complete local validation
  successfully and reconfirmed the locked cube hashes, secret scan, and all 22
  untouched `exfonts/` files. Railway authentication succeeded, but the
  connected workspace exposed zero projects. The account owner subsequently
  accepted Railway's Terms of Service, but the same workspace still exposed no
  project or service to deploy. The existing active private/custom Sites
  project remained at version 18 and its runtime-variable store exposed no
  Phase 6 keys. No backend, migration, or frontend deployment was claimed, and
  real-user acceptance tests were not run.
- The resumed 2026-07-30 cloud pass deployed the FastAPI service and Alembic
  head, verified production readiness and exact-origin CORS, and permanently
  normalized Neon `postgresql://` direct and pooled URLs for asyncpg without
  logging connection strings.
- Private Sites live-mode verification exposed a hosting-boundary defect before
  the request reached Railway. A same-origin Phase 6 API proxy now forwards
  only approved headers, blocks upstream redirects, preserves normalized API
  errors, and never logs tokens or request bodies. Focused proxy regression
  coverage and the complete 63-test frontend suite pass; private redeployment
  and real-account acceptance are in progress.

- The post-Phase-6 motion-completeness pass added centralized press, item,
  component, panel, and region timing; bounded route and row choreography; and
  restrained panel, dialog, search, Quick Capture, and status feedback without
  adding a motion dependency or changing the approved material system.
- Connections, Memory, and Activity reuse their existing central tiles, rings,
  and signal dots for state-aware relative orbital motion. A shared visibility
  controller pauses ambient loops offscreen, in hidden documents, for the
  privacy-paused state, and under reduced-motion preferences.
- Sign-in, onboarding, Today, Timeline, Insights, NEXUS, Knowledge, Nexus
  Notes, Search, Automations, Connections, Permission Centre, Memory, Activity,
  Settings, Technicals, global search, and Quick Capture received rendered
  motion review. Entry motion remains on route content while the shell,
  navigation, context bar, and locked cube stay stable.
- Motion verification covered 1440 x 900, 1280 x 800, 768 x 1024,
  390 x 844, and a 720 x 450 reflow equivalent to 200% zoom. Populated,
  loading, empty, partial, stale, degraded, denied, offline, success, running,
  and recoverable-failure states retained their hierarchy with no
  document-level horizontal overflow. Global Search and Quick Capture retained
  focus containment, restoration, and narrow-viewport fit.
- Motion-pass validation passes 65 frontend tests, 14 backend tests,
  TypeScript, ESLint, Ruff, strict MyPy, Next.js and Sites/vinext production
  builds, `git diff --check`, the secret scan, browser console and hydration
  inspection, locked-cube hashes, both supplied SVG hashes, and the unchanged
  22-file `exfonts/` manifest.
- Product-owner review found the first motion cadence too fast. The follow-up
  calibration moves item, region, panel, feedback, and semantic orbit motion
  toward the calm end of the approved ranges while preserving the same
  hierarchy, states, geometry, reduced-motion behavior, and stable shell.
- A second rendered review exposed two calibration issues: card arrival still
  felt rushed, and higher-specificity legacy dot positions displaced some
  orbital centers. Card entry now takes 1200 ms, every animated dot explicitly
  resolves from the same center, all radii remain within the illustration, and
  the central tile no longer translates away from that center.
- A third product-owner cadence review confirmed that the remaining visible
  motion still read too quickly. Region and panel entry now take 900 ms, card
  and row entry takes 1200 ms, attention orbits take 28–36 seconds, steady
  orbits take 32–40 seconds, and degraded motion takes 48 seconds. Immediate
  press acknowledgement remains responsive at 160 ms.

## Reconciliation validation

- The current platform branch and motion branch are combined without changes to
  the locked cube source. LF checkout rules retain its approved hashes on Windows.
- The API client rejects malformed success envelopes and distinguishes an unknown
  save outcome after a connection loss from a confirmed failure. Two regression
  tests cover these cases.
- Daily context is visibly identified as a sample day, including narrow layouts.
- Local validation: 72 frontend tests, 16 backend tests, TypeScript, ESLint,
  Ruff and strict MyPy pass. Next.js and Sites/vinext production builds pass
  independently. Browser checks cover Today, Connections, Memory, narrow layouts
  and Quick Capture opening/closing, with no horizontal overflow or page errors.
- The local npm distribution failed to invoke nested `npm` in postbuild; running
  the Sites build directly succeeded. This is a local tooling limit.
- These are local software checks, not production Firebase/Neon acceptance.

## Current implementation assumptions

- The existing cinematic landing page is the accepted public visual baseline.
- Core student data is deterministic and set in Bengaluru/IST.
- `mock` remains the deliberate default and preserves all accepted demo state.
- `phase6-live` requires configured Firebase identity and the FastAPI service.
  It persists the Phase 6 profile, settings, places, manual captures, and
  related Activity only.

## Mock/live status

- UI: landing, application shell, Today, Timeline, Insights, NEXUS, Knowledge,
  Nexus Notes, Search, Automations, Connections, Permission Centre, Memory,
  Activity, Settings, Technicals, sign-in, and onboarding implemented
- Backend: FastAPI identity, user, profile, preference, place, manual capture,
  and Activity APIs implemented
- Persistence: SQLAlchemy/Alembic PostgreSQL foundation implemented; isolated
  migration and API tests pass
- Identity: Firebase web sign-in and server token verification implemented,
  pending deployed end-to-end verification
- Integrations: opt-in public geocoding/weather and optional OSRM implemented
  for the standalone commute planner; productivity connectors remain mocked
- Notifications: Phase 8 API, durable worker/inbox and opt-in FCM plumbing
  implemented; deployed browser/device receipt unverified
- AI: not implemented
- Android: not implemented

Outside the standalone commute planner, Calendar, route, weather, task, future-source, document, conversation, search,
connection, permission, memory, automation, export, provider deletion,
approval, and action results remain deterministic mocks behind provider-neutral
service boundaries. No model, productivity provider or notification service is called.

Quick Capture does not read the clipboard, call a model or parser service, or
write to a calendar provider. It renders pasted markup as plain text and uses
only bounded deterministic extraction for clearly formatted scheduling fields.
In live mode, reviewed notes and local event drafts persist in NEXUS and appear
in Activity; they do not write to a provider calendar.

## Known limitations

- The saved private Sites project returns `project_not_found` through the
  current connection. The owner reports lost credentials. No replacement Site
  was created. Deployed sign-in, reload persistence and cross-user isolation
  remain unverified. Phase 7 release acceptance remains gated on Phase 6 cloud
  acceptance; isolated development is permitted by D-035.
- Mock action approvals outside the Phase 6 durable boundaries still update
  only deterministic local state and reset on route reload.
- Phase 3 connection setup, sync, reconnect, disconnect, export, deletion,
  notification, retry, and reversal operations are interface-complete
  simulations; they do not contact providers or change real data.
- Quick Capture is durable only in configured `phase6-live` mode. File
  attachments, rich text, voice input, automatic clipboard monitoring, and
  provider calendar writes remain out of scope.
- Unified search covers the deterministic Phase 2 fixture corpus, not a live
  index or RAG system.
- The supplied `.svg` contains an embedded PNG rather than native vector paths,
  so its scaling quality is limited by the embedded raster.
- The Cloudflare/vinext build reports a non-blocking chunk-size warning caused
  primarily by the existing cinematic WebGL dependencies.

## Next phase

Restore existing deployment access and verify the earlier cloud gates, remaining
Phase 7 scope and Phase 8 scheduled/device acceptance. The next development
phase is Phase 9 — Calendar and timetable; no productivity OAuth, model or
Android application is implemented by the notification change.
