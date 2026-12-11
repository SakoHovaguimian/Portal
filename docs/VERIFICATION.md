# Migration verification

## Signed-In Rendering And Dashboard Stability — December 11, 2026

Repeated the preceding build’s measurements on a local production demo with Chrome 159. These medians cover three cold visits per row and build. The 390 × 844 phone viewport used 150 ms latency, 1.6 Mbps down and 750 Kbps up. Combined runs also used 4× CPU slowdown.

| Page       | Direct Throttling | CLS Before → After |  LCP Before → After | LCP Delta |
| ---------- | ----------------- | -----------------: | ------------------: | --------: |
| Dashboard  | CPU And Network   |      0.664 → 0.000 | 3,288 ms → 1,544 ms |    −53.0% |
| Dashboard  | Network Only      |      0.664 → 0.000 | 3,108 ms → 1,512 ms |    −51.4% |
| Chat       | CPU And Network   |      0.000 → 0.000 | 3,480 ms → 1,516 ms |    −56.4% |
| Appearance | CPU And Network   |      0.000 → 0.000 | 3,680 ms → 1,608 ms |    −56.3% |

All six Dashboard runs recorded zero unexpected layout shifts. The same introductory text was the largest painted element before and after. The last Dashboard data response arrived at 3,430 ms under combined limits, previously 3,439 ms. With network limits alone it went from 3,270 to 3,337 ms. The page reserves space while these requests finish.

All 12 updated loads received signed-in content in the initial HTML with no browser onboarding request. Each previously required one. All 12 session keep-alives finished. Appearance now starts loading its preview fonts earlier. Its window load event moved from 3,146 to 4,302 ms, while the last font arrived at 3,573 ms, previously 4,850 ms. The median longest task fell from 259 to 97 ms. Compared computed styles across nine previews in both modes after trimming the inline variables. The sampled styles matched.

Repeated 18 Lighthouse 13.7 performance audits with the same simulated settings as the baseline below. All completed without a timeout, compared with 18 warnings before the keep-alive fix. The earlier signed-in scores were provisional. The only HTTP error was the existing missing favicon.

| Page       | Desktop | Mobile | Mobile LCP | Mobile TBT | Mobile CLS |
| ---------- | ------: | -----: | ---------: | ---------: | ---------: |
| Dashboard  |      99 |    100 |     904 ms |      30 ms |      0.000 |
| Chat       |      99 |    100 |     904 ms |      33 ms |      0.000 |
| Appearance |     100 |    100 |   1,053 ms |      12 ms |      0.000 |

Checked the initial headings and browser requests on 11 signed-in routes. An incomplete demo account could access recovery routes and resume Preferences after a reload. Dashboard and Experience redirected to setup, and the Dashboard API returned 403. Completing setup restored the requested Dashboard model and search, and the API returned 200. Checked empty, delayed, failed and populated data, row density and model switching. A follow-up fix to Retry restored the column labels alongside the rows. Three additional Dashboard visits after that fix had zero CLS, no browser onboarding requests and a median LCP of 1,508 ms under combined limits.

`npm run check`, `DEMO_MODE=true npm run build` and `git diff --check` passed. The second formatting pass was stable. The build retained the existing experimental SQLite warning. These measurements cover the local demo. Real-user vitals, production infrastructure and live authentication were outside this verification.

## Browser Performance — December 11, 2026

Ran 42 Lighthouse 13.7 performance audits against the optimized local production demo in headless Chrome 159. Each cell is the median of three separate cold runs. Desktop used 1350 × 940, 40 ms RTT and 10,240 Kbps. Mobile used 412 × 823, 4× CPU slowdown, 150 ms RTT and 1,638 Kbps. [Lighthouse simulated these conditions](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md). The scores compare device profiles on the same build.

| Page       | Desktop | Mobile | Mobile LCP | Mobile TBT | Mobile CLS |
| ---------- | ------: | -----: | ---------: | ---------: | ---------: |
| Home       |     100 |    100 |     1.20 s |       8 ms |      0.000 |
| Login      |     100 |    100 |     1.35 s |       8 ms |      0.000 |
| Privacy    |     100 |    100 |     1.21 s |       5 ms |      0.000 |
| Blog       |     100 |    100 |     1.20 s |       5 ms |      0.000 |
| Dashboard  |      99 |     80 |     4.51 s |     112 ms |      0.112 |
| Chat       |      99 |     84 |     4.52 s |      63 ms |      0.000 |
| Appearance |      98 |     77 |     5.86 s |     139 ms |      0.000 |

All 18 signed-in audits reached the requested page with a populated demo account and reported a load-time warning. The session keep-alive received HTTP 200, but Chrome still marked the request as unfinished at the 11-second collection limit. A separate pilot with the default 45-second limit also timed out. Treat these signed-in scores as provisional. The public audits completed without warnings. The only HTTP error in the 42 reports was a missing `/favicon.ico`.

The Registered Models panel moved during Dashboard loading in two of three mobile runs. Appearance requested seven fonts totaling 265,599 bytes, including its previews. Login requested one font totaling 40,718 bytes. Lighthouse TBT measures blocking during load. Interaction timings require separate browser input.

### Applied CPU And Network Limits

Recorded 33 separate cold navigations in Chrome with a 390 × 844 touch viewport and 2× pixel density. Applied a 4× CPU slowdown and network limits of 150 ms latency, 1.6 Mbps down and 750 Kbps up. Each result is the median of three runs with the same configuration. The last column compares both limits with the unthrottled phone viewport.

| Page      | Normal LCP | CPU Only | Network Only | Both Limits | LCP Change |
| --------- | ---------: | -------: | -----------: | ----------: | ---------: |
| Login     |      64 ms |   108 ms |     1,512 ms |    1,544 ms |  +1,480 ms |
| Dashboard |     144 ms |   440 ms |     3,108 ms |    3,288 ms |  +3,144 ms |

With both limits applied, median LCP was 1,604 ms for Home, 3,480 ms for Chat and 3,680 ms for Appearance. On all three signed-in pages the first paint showed the loading label around 1.5 s. The browser started the onboarding request 3.0–3.2 s into navigation. Main content appeared after that request completed.

Dashboard CLS with both limits ranged from 0.112 to 0.664 with a median of 0.664. Across all six network-limited runs the Registered Models panel moved down 146–202 px when the summary arrived. It moved back up 56 px in four of those runs. The largest shifts also involved Sample Analytics in the demo. The remaining four directly measured pages recorded zero load-time CLS.

### Interaction Profiles

Measured 42 taps across 12 visits with both limits enabled. Recorded a DevTools trace for the first of three visits to each page. Median interaction latency per visit was 64 ms on Login, 88 ms on Dashboard, 80 ms on Chat and 232 ms on Appearance. The actions covered password visibility, mobile navigation, mode toggles and theme selection. Selecting Carbon took 296 ms with tracing and 232 and 224 ms without it. The traced Carbon interval included 193 ms of style recalculation and 101 ms of layout, including work after the first paint.

These are [lab measurements](https://web.dev/articles/lab-and-field-data-differences) on one machine with loopback HTTP/1.1, a simulated phone and local demo services. Field Core Web Vitals, physical phones, deployment infrastructure and live integrations remain unmeasured.

## Performance And Security — December 11, 2026

Compared `fb1d0cf` with the updated production demo on the same machine using Node 22.21.1. Estimated cold loads count the HTML, unique initial modern scripts and script preloads, linked CSS, and explicitly preloaded WOFF2 files. Each text asset was gzipped individually at level 6. Fonts use their file sizes. Counts exclude images, subsequent requests, prefetches and protocol overhead.

| Route                  | Before (bytes) | After (bytes) |  Delta | Gzipped JS Before → After (bytes) |
| ---------------------- | -------------: | ------------: | -----: | --------------------------------: |
| `/login`               |        772,514 |       438,572 | −43.2% |                 574,129 → 331,621 |
| `/privacy`             |        766,740 |       344,584 | −55.1% |                 570,884 → 247,201 |
| `/blog`                |        774,859 |       439,167 | −43.3% |                 575,227 → 334,700 |
| `/dashboard`           |        838,313 |       496,815 | −40.7% |                 643,193 → 399,615 |
| `/chat`                |        848,140 |       516,052 | −39.2% |                 653,003 → 418,712 |
| `/settings/appearance` |        839,009 |       513,298 | −38.8% |                 643,839 → 416,015 |

- Moving theme definitions into cacheable CSS reduced uncompressed login HTML from 843,010 to 34,722 bytes. Gzipped login CSS grew from 46,303 to 59,606 bytes. Login loaded 18 initial JS files instead of 9 and preloaded one font instead of three.
- After five warmups per URL, the median time to read a complete response over 50 sequential localhost requests went from 13.17 to 4.93 ms for Login, 12.83 to 4.36 ms for Dashboard and 0.98 to 1.13 ms for the session API. Browser rendering and field Core Web Vitals were outside this measurement.
- Checked all 960 token names in each of the 18 theme and mode combinations. Exercised sign-in, protected redirects, logout, mobile theme persistence and keyboard focus, chat, feature request creation, public journal pages and the component catalog in the local demo. No browser console errors or warnings appeared.
- Confirmed per-response script nonces, private redirects, session revocation, onboarding restrictions, cross-origin rejection, the 64 KiB account input limit, upload permissions and image signature validation. Verified attachment content, the response sandbox and demo reset. Live backend, Firebase, push, Socket.IO, analytics and deployment ingress were outside this verification.
- `npm run check`, `DEMO_MODE=true npm run build` and `git diff --check` passed. The second formatting pass left the edited source unchanged. Full and production-only npm audits reported zero findings. The build retained the existing experimental SQLite warning.

## Portal Page Layout Overhaul — November 27, 2026

- Reviewed the public landing, authentication, privacy, journal, workspace, administration, onboarding, Developer Settings, and Experience layouts in local demo Chromium. The route review used 1440px desktop and 390px phone viewports, with additional 320px checks for narrow controls. The public demo action opened the sign-in presets and the selected preset reached Dashboard.
- Developer Settings rendered 32 component families on one page. Search and keyboard jumps reached the correct examples, legacy component and category links focused their targets, and an edited counter value survived a jump away and back. All eight themes switched at 390px. Carbon dark persisted across navigation. The combined library hydrated without console errors after stabilizing the time scrubber’s browser and server formatting. Computed search placeholder contrast ranged from 5.99:1 to 9.87:1 across the sixteen theme and mode combinations.
- Exercised directory search and browser Back, profile validation, feature request creation/edit/deletion, failed job retry and attempt history, onboarding resume and return path, chat send and details, publishing search and unsaved previews, notification bulk and delivery controls, and legal disclosures. Verified the demo empty and error states and restored normal responses from the shell. The mobile navigation menu restored focus after Escape. Chat search focused the input when opened by keyboard. The latest message text and Send remained visible at 320 × 600 and at a simulated 390 × 500 viewport with the composer focused.
- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed. The supplementary Impeccable scan reported typography advisories and a warning for the existing theme-owned star-rating easing. `designmd lint DESIGN.md` reported zero errors and three existing mirrored-token warnings. Browser verification used local demo data. Live backend, Firebase, realtime, push, and analytics integrations were outside this check.

## Shared Theme Roles — November 27, 2026

- Removed the Carbon-only Back label setting and moved font registration into the theme system. The shell uses its shared labeled button in every preset. A source audit found theme identity used for registration, application, persisted selection, previews, and motion resolution.
- In the local production demo, switched all eight presets in light and dark mode. Checked the visible Back label, computed button and field radii, body font, accent, and sheet timing. At 390px, Carbon dark survived reload with no horizontal overflow, its shared toast respected reduced motion, and Enter on Back returned to Dashboard. The public article index also picked up the selected font and mode.
- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed. The supplemental strict design audit returned the same 57 findings as the prior Carbon audit. Browser verification used local demo data.

## Animated Counter And Step Player — November 21, 2026

- Passed `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check`. The supplemental strict design audit reported the same 57 findings against the starting revision and the updated tree.
- In the local production demo, found both previews in the catalog. Exercised digit rolling across a grouping boundary, Western and Indian grouping, sign reversal, and precision changes. Checked keyboard playback, visibly advancing progress, preserved progress while paused, selection, replay, looping, transport placement, and passive steps.
- Verified both previews at 390px with no document overflow in the macOS / iOS dark theme. Saved Reduced Motion snapped the digits and hid the continuous playback fill while steps still advanced on schedule. Restored the browser's original appearance settings. Verification used local demo data.

## Interactive Component Library — November 15, 2026

- Verified that all seven new components appear in the catalog. In the local demo, exercised Card Swap by click and fling, Orbit Carousel by swipe and keyboard, Assignee Picker by selection and layout change, and Time Scrubber by dragging and crossing midnight with the keyboard.
- Verified Image Compare by dragging, changing position with the keyboard, and toggling its labels. Checked Create Menu with both keyboard and pointer, including item activation, return focus, and a single pointer press on a menu that opens over its trigger. Inspected the Time Scrubber, Image Compare, and Create Menu at 390px.
- Exercised Voice Note with local sample audio through pointer hold, keyboard recording, slide-to-cancel, playback, seeking, and discard. Microphone permission and hardware capture were outside this browser verification.

## Feature Declarations And Copy Rules — November 13, 2026

- Added one server-only declaration per optional feature for navigation, page/API ownership, demo handling, global/account resets, and optional live adapters. The registry composes enabled declarations. Browser navigation and auth redirects receive serializable routing data through the root runtime provider. Shared sidebar defaults and dispatcher-specific feature lists were removed.
- Moved legacy Chat messages/state into Chat and extracted Dashboard, Feature Requests, and User Directory demo handlers into their modules. Shared identity/profile behavior stays in the demo core. Notification fixtures receive routing through the request/reset context and fall back to the configured home page when a destination is unavailable.
- Reorganized the single strings catalog into contextual sections and moved the unchanged country/region dataset into `src/components/ui/data/addressCountries.ts`, with independent country and region models. Copy rules now live at the top of the catalog and in `docs/STRINGS.md`. Semantic key names replace all repeated casing annotations, and their callers were updated. The validator covers all UI exports and ignores casing-comment overrides. The 404 page now uses the existing title-cased Resource Not Found heading.
- `npm run check` and `DEMO_MODE=true npm run build` passed under Node 22.21.1. The production build generated 32 pages. The second full ESLint formatting pass left maintained source unchanged. Catalog comparison against starting revision `5f47510` confirmed unchanged display values, formatter bodies, array order, and country/region records after semantic key renames. Initializer dry-run and sharing help passed. Staged and unstaged whitespace checks passed.
- In-memory validator probes rejected lowercase titles/actions/statuses in feature exports, a nested title inside validation, array options, conditional/template output, and a casing-comment bypass. Prose, data, and canonical brand spelling retained their rules.
- Local production demo HTTP workflows passed anonymous access denial and 14 authenticated reads across the modules, legacy and conversation Chat create/send/pin, Feature Request create/update/validation, empty/error/recovery simulation, global resets, and onboarding completion gating. A per-account reset removed onboarding Chat history while preserving another account's history. Synthetic records were reset afterward.
- A disposable source copy with optional capabilities disabled passed `npm run check`, 16 API denials, seven page denials, own-profile access, dashboard model filtering, and disabled sidebar-link absence in the returned HTML. After deleting Chat source/routes and removing its declaration/client service registration, the disposable copy still passed all static checks. With Notifications enabled afterward, removed Chat APIs returned 404, surviving notification destinations fell back to Dashboard, and global reset restored the inbox.

Browser automation reported local browser access unavailable for this chat. Interactive hydration, visual layout, keyboard/focus behavior, and narrow-screen rendering remain unverified in this task. The HTTP checks used local synthetic demo data. Live backend/Firebase/realtime/push/analytics integrations were outside this verification.

## Design Quality And Theme-Owned Motion — November 12, 2026

Reviewed the seven principles from the supplied video transcript against shared primitives, theme objects, demo content, and representative application pages. [Design quality](DESIGN_QUALITY.md) records the evidence and remaining screen-author responsibilities. The established identities remain intact; changes focus on shared behavior and details.

- Added independent theme profiles for modal, alert, sheet, menu, and toast entrance/exit duration, scale, travel, and easing. The compiler, presentation resolver, generic Modal, queued alerts/sheets, mobile navigation, and authored popovers consume the same canonical roles. Saved/scoped/per-request overrides remain supported. Reset restores individual profiles; older saved preferences/theme objects remain valid.
- Toasts enter from their nearest edge, put the newest item nearest that edge, and move earlier items through reusable interruption-aware FLIP wrappers. Dismissal closes gaps after the shorter exit. Resize measurement uses resting wrapper geometry, so offscreen entrance transforms do not create false overflow. Safe-area bounds, viewport clipping, scrolling, matching toast corners, and hover/focus lifetime pausing are shared behavior.
- Bottom sheets offer direct pointer movement, short-drag settling, distance/velocity dismissal, and keyboard/click alternatives. Removed the positional sheet badge, standardized Field label spacing to 8px, and removed mount-only animation from static messages/badges/chips. New demonstration copy stays in strings.ts.

Verification under Node 22.21.1:

- Final `npm run check` passed: zero-warning ESLint, route-aware typecheck, installed Next.js diagnostics, strings/title case, semantic colors, shared-control ownership, and Tailwind canonical classes. Final `DEMO_MODE=true npm run build` passed with 32 generated pages. `git diff --check` passed.
- Focused ESLint formatting ran twice across 41 changed/new source files with zero changes on both passes; the final small preview-label/import-order edit also passed focused formatting and the full checks/build. `designmd lint DESIGN.md` returned zero errors and three existing mirrored-token warnings (text/muted/border are not referenced by its component frontmatter; runtime theme objects remain canonical).
- Local demo browser on port 4403 verified all seven themes’ distinct runtime profile values. Cupertino resolved modal/sheet/menu/toast entrances to 320/420/380/440ms; Blueprint resolved 160/220/200/260ms. A keyboard-edited 190ms saved exit reached a sheet, and persisted through a hot reload; reset restored theme defaults.
- At 1280px and 390px: inspected edge entrance and wrapper transforms during repeated insertion, top newest-first and bottom newest-last order, dismissal, and wrapped toast copy. A 12-toast stack was bounded to 812px inside the 844px viewport with auto overflow and pointer-operable scrolling. Document width stayed at viewport width (1280/390px). Bottom-center placement had 16px side margins and no false overflow.
- Keyboard focus held a default 4.2-second toast past its normal expiry; Enter dismissed it. Bottom-sheet short drag settled without closing, long drag dismissed, and Enter on the handle dismissed with trigger focus restoration. Mobile navigation used the menu profile (300ms entrance / 180ms exit in Portal) and closed with Escape. Saved Reduced Motion produced `animation: none` and `transform: none` for both toast and sheet.
- The existing Arrange Items reorder operation still changed order correctly. Its generic Modal resolved 260ms/160ms, initially focused its title, and retained a nested authored Select with the menu profile and trigger origin; the popup’s first Escape preserved the parent dialog. Alert preview initially focused its safe action. Light and dark surfaces were inspected. Screenshot: `portal-motion-stack.jpg` in this chat’s visualization directory.
- Browser preferences were restored to Portal / Dark / Follow Device Settings with theme-default overlay motion; the temporary viewport and owned browser tab were cleaned up, and the owned demo server was stopped with port 4403 closed. All application requests stayed in local demo mode; no live integrations were exercised. No tests, Xcode builds, worktrees, staging, commits, or pushes were created.

Limits: the supplemental frontend skill’s full strict scanner again stalled in HTML/regex parsing and was interrupted without a report; it is not a passing audit. Device-level reduced-motion emulation, cross-device touch hardware, screen-reader announcements, full zoom/accessibility certification, live backend/Firebase/realtime/push/analytics integrations were not verified. Local demo behavior and the project-owned checks above are the completion evidence.

## Portal Adopts Existing Obelisk Style — November 12, 2026

Obelisk's existing `docs/prompts/LINTING_FORMATTING_SEMANTICS.md` was read as the style reference. Obelisk remained unchanged and its working tree was clean at final verification. Portal owns its local enforcement; no companion checkout, shared package, copied executable baseline, or cross-repository comparison is required.

Five GPT-6.1 Sol agents with extra-high reasoning audited one exclusive three-module assignment each. Every maintained module file and relevant direct caller was reviewed. Final coverage includes 443 module files:

| Assignment | Modules                                          | Files |
| ---------- | ------------------------------------------------ | ----: |
| Sol 1      | Account Tools, Auth, Background Jobs             |   107 |
| Sol 2      | Blog, Chat, Component Library                    |   199 |
| Sol 3      | Dashboard, Developer Settings, Engagement        |    33 |
| Sol 4      | Experience, Feature Requests, Notification Inbox |    63 |
| Sol 5      | Onboarding, Settings, Users                      |    41 |

- Corrected package/shared/feature import grouping and resolved-path order, with contextual buckets in composition roots and large mixed sections. Package order, side-effect barriers, import bindings/type modifiers, registrations, and construction order were preserved. Portal's ESLint now permits the group boundaries required by Obelisk's existing guide.
- Reviewed compact/expanded block and class padding, constructor layout, exact MARKs, method-bearing interfaces, named callback/closure results, model boundaries, naming, and file hygiene. Existing Portal indentation, punctuation, and wrapping remain its established file family, as Obelisk's guide requires.
- Split independent model/schema/enum declarations into 28 module model files, including shared live/demo pin and legal-query validators and endpoint transport envelopes. Added one unchanged Firebase error-response model under its existing service owner. Schema values, defaults, strictness, response fields, inferred contracts, and parse/await placement were preserved.
- Clarified internal names and split compressed statements. Hook-free section helpers in the chat workspace, thread, composer, and article fields preserve rendered elements, keys, classes, handlers, hook owners, and state lifetimes. All authored copy and theme values remain unchanged.
- Shared infrastructure and tooling import sections were checked separately. No repository/controller layer, dependencies, tests, worktrees, commits, pushes, or index mutations were introduced by this task. A separately staged blog-model change was left staged.

Verification completed under Node 22.21.1:

- Every assignment passed focused ESLint with zero warnings, canonical formatting idempotence, and scoped whitespace checks. Final global `npm run format:code` passed twice with identical hashes across 1,087 maintained code files on the second pass (`fcdda86e329113519664cfd386fdf1811ea4779cdb1fe124c208fb050c036ec5`).
- `npm run check` passed: ESLint, type generation/TypeScript, installed Next.js editor diagnostics, strings, colors, shared controls, and Tailwind checks. `DEMO_MODE=true npm run build` passed. Both staged and unstaged `git diff --check` passed.
- JSX parity review compared all 289 changed TSX files against HEAD: rendered tag counts, literal attributes, and hook-call order were unchanged. Agent review also checked moved model declaration ASTs and closure/await semantics. The shared Firebase error envelope retains its original validators.
- An owned production demo on port 4402 returned 200 for 19 route smoke reads spanning all modules. Public sessions contained user/expiry/setup fields only. Account FAQ/legal/device and notification reads returned 200; an extra strict legal-query key and an invalid notification read value returned 400. Anonymous API access returned 401 and a foreign-origin session mutation returned 403.
- Browser verification covered demo preset sign-in, the empty conversation state, creating a synthetic conversation, sending and pinning a synthetic message, details/pinned-message rendering, safe-focus draft navigation with retained text, and dialog focus restoration. A simulated request error showed retry actions; normal-response recovery restored the existing conversation and message.
- The article editor showed its validation errors and retained entered fields, generated the slug, added a heading block, and successfully saved a synthetic draft. Chat and editor were inspected at 1280px and 390px; both narrow views had a document width of 390px. The saved desktop screenshot is `portal-style-audit.jpg` in this chat's visualization directory.
- Simulation was restored to normal. The browser tab and temporary viewport override were cleaned up; the owned production server was stopped and port 4402 closed. All mutations were confined to ephemeral local demo state.

Limits: live Firebase/backend refresh, sockets, Messaging, analytics, and external media/provider delivery were not exercised. The supplemental frontend skill's strict text scanner stalled in HTML/regex parsing and was interrupted without a result; it is not recorded as passing. Project-owned checks and the module/manual gates above passed.

## Remote Sharing — November 12, 2026

- Applied the same script cleanup as Obelisk: focused option parsing and server-startup/readiness helpers, descriptive names, standard MARKs, and separate Windows/POSIX cleanup methods. Portal's env-file loading, process-only public origin, centralized copy, default port, and cancellation behavior are preserved. Focused ESLint fixes passed twice with identical file hashes on the second pass; all sharing scripts passed `node --check`.
- After the cleanup, `npm run check` and `DEMO_MODE=true npm run build` passed under Node 22.21.1. The real public demo share rendered the login page in a browser; HTTP demo login/dashboard checks returned 200, and a foreign-origin mutation returned 403. Help, invalid-port, missing-helper, and occupied-port checks behaved as before. Control + C exited 0, removed the owned tunnel/Next.js process tree, and closed port 4401. Formatting and ownership changes are limited to the sharing scripts; no tests were added.
- Added `npm run share` with a temporary Cloudflare Quick Tunnel, configurable local port, process-only public origin, and exact Next.js development-origin allowance. Environment files and backend ownership are unchanged.
- `npm run check` and `DEMO_MODE=true npm run build` passed under Node 22.21.1. Focused ESLint fixes were run twice; `git diff --check` passed. No tests were added.
- A real Quick Tunnel served the demo login and dashboard in the browser. Demo account sign-in and subsequent authenticated proxy reads/mutations returned 200. Control + C returned exit 0, removed the owned tunnel/Next process tree, and closed the local port. Invalid-port, missing-helper, and occupied-port paths failed without reusing another server.
- No live Firebase, backend, Socket.IO, Messaging, or analytics integration was exercised. Windows process-tree cleanup and Cloudflare email-code protection were not manually exercised. The preview tunnel was stopped after verification.

## Portal Standards Migration — November 3, 2026

Completed every module and shared-file gate using four Luna Max workers, exactly three modules per worker, with one module active per worker and coordinator acceptance before advancing. The coordinator handled the remaining two modules and all shared files. The durable contract is [Portal Code Standards](PORTAL_STANDARDS.md), linked from AGENTS and all module/service/query authoring guides. The one-off migration prompt and temporary rollout ledger have been removed.

ESLint now owns all maintained JavaScript/TypeScript formatting with no rollout exclusions. Six small AST rules cover expanded-block boundaries, constructors, service MARKs, interfaces, named callback returns and Zod enums; existing Next/copy/color/shared-control/Tailwind checks remain active. Prettier owns compatible non-code files only. Model moves retain schemas with their inferred/derived inputs and narrow compatibility exports. JSX uses hook-free local section/row helpers while preserving state owners, hook dependencies, keys, DOM and semantic styles. No dependencies, product copy, API contracts or CSS values changed.

- `npm run format` passed twice; SHA-256 comparison of 997 maintained files showed **zero changes on the second pass** (generated `next-env.d.ts` excluded).
- `npm run check` passed after final source formatting: zero-warning ESLint, route generation/TypeScript, Next editor diagnostics, strings/title case, semantic colors, shared controls and canonical Tailwind classes.
- `DEMO_MODE=true npm run build` passed: successful optimized compilation, TypeScript and 31 generated static pages. `git diff --check` passed.
- Full diff/model/caller review and a supplemental source audit found no hook-owner/dependency-array or await-count changes across the original 678 source files and 920 final source files. Embedded theme/worker scripts are structurally equivalent after whitespace/control-flow-brace normalization. Canonical enum reuse and shared identical action helpers explain removed duplicate literals; these checks supplement manual review rather than prove behavioral equivalence.
- Production ran on port 3002 because a separate development server occupied 3001. Browser demo sign-in reached the complete catalog. HTTP verified protected page rendering, directories/dashboard/notifications/onboarding/devices, anonymous 401, restricted staff 403, foreign-origin mutation 403, invalid input 400, synthetic feature create201/update200/read200/delete204, other-owner404 and deleted404, public publishing page200 and authenticated public-data200, unknown page404, and an empty demo Messaging worker200. The synthetic record was removed. An initial devices request used an incorrect path and returned404; the canonical `/portal/account-tools/devices` returned200. Anonymous access to the authenticated proxy returns401; public pages use their existing server read path.
- Desktop/narrow browser coverage includes state/error/retry/empty/success, validation focus, retained drafts, local mutations, overlays, navigation, keyboard controls, themes and 390px layouts; details follow. Production screenshot: `/tmp/portal-standards-production.jpg`.

Known limits: auth failure focus and the native Browser Back/tool path were reproduced in original implementations and preserved, as detailed below. App Back and link guards passed. Live Firebase/backend refresh, sockets, push, assistant generation and analytics were not exercised. No native notification/microphone permissions or external writes were triggered. The supplemental Premium strict text audit was interrupted after several minutes without a result; its stack was in HTML/regex scanning, so it is **not a passing audit**. Project-owned checks and manual gates passed. No tests, Xcode builds or worktrees were created. The owned production process and temporary viewport override were cleaned up; the separate development server was left running.

| Owner       | Module                | State    |
| ----------- | --------------------- | -------- |
| Luna A      | feature-requests      | Accepted |
| Luna A      | users                 | Accepted |
| Luna A      | chat                  | Accepted |
| Luna B      | blog                  | Accepted |
| Luna B      | engagement            | Accepted |
| Luna B      | account-tools         | Accepted |
| Luna C      | notification-inbox    | Accepted |
| Luna C      | onboarding            | Accepted |
| Luna C      | auth                  | Accepted |
| Luna D      | dashboard             | Accepted |
| Luna D      | settings              | Accepted |
| Luna D      | dev-settings          | Accepted |
| Coordinator | component-library     | Accepted |
| Coordinator | experience            | Accepted |
| Coordinator | Shared Infrastructure | Accepted |

### Feature Requests Gate

All eight module files and both route callers reviewed. Focused ESLint and whitespace checks pass. Browser at 390px/desktop: create clears only on success; update toast; dirty navigation Keep Editing retains draft; whitespace validation focuses the field; cancel delete retains draft; confirmed deletion returns to list and removed only the verification record. Empty URL query, simulated 503/retry with failed-create draft retention, bounded loading and populated recovery verified. No horizontal overflow at 390px. Anonymous API returns 401; public demo session keys contain no tokens. The final serialized project check passes.

### Users Gate

All ten files and three route callers reviewed; normalized TypeScript AST diff reviewed in full. Focused ESLint and whitespace pass. Demo desktop directory, detail, empty query and simulated retryable error checked. Profile: blank-name validation focuses First Name; dirty navigation safe action retains draft; successful save updates profile toast and public session; failed simulated save retains typed draft and inline error; email remains read-only; 390px profile fits without overflow. Restored original synthetic first name and Populated simulation. New model exports preserve callers. Final serialized project checks pass.

### Notification Inbox Gate

Full normalized diff and all new models reviewed, including corrections to independent view/mutation models, row/channel composition and nested live/demo service MARKs. Focused ESLint/whitespace pass; serialized project typecheck passes after all extraction imports settle. Browser verified single read/unread counts, search/no results/clear, archive confirmation safe focus and cancellation, saved preference toggle/restore, manual timezone save and automatic restore, failed-save retained preference choices/discard, query error with Try Again, empty scenario and populated recovery. Inbox and settings fit 390px without document overflow. HTTP verifies SELECTED bulk read/restore, zero-match FILTERED archive (no fixture removed), invalid timezone 400, preferences/settings reads. Demo push explanation inspected; no permission requested.

### Chat Gate

All four module files plus route/container/realtime callers reviewed. Focused lint/whitespace and project typecheck pass. Corrected collection to focused renderMessageRow with unchanged key. Browser checks: seeded log, send success and cleared compose input, local simulated alert, failed send retains controlled draft, empty scenario without record removal, populated recovery, 390px no overflow. Polling/invalidation/await and subscription ownership unchanged by full diff review. Only a synthetic demo chat message was added; this process was created for verification.

### Blog Gate

All module changes reviewed through full normalized TypeScript diff, new props/mutation models and schema moves; all direct caller exports reviewed. Corrected missing revision import and split independent cover-preset/image-url models. Focused lint/whitespace and serialized typecheck pass. Public browser search/no-results/clear and structured article reader inspected at 390px. Staff directory and editor checked: validation focuses title, block palette/add divider, local preview retains current title, save feedback, safe-focus publication and delete-cancel dialogs, published state and 390px no overflow. A deliberate external demo revision change produced the expected conflict message while preserving the typed draft. HTTP: ordinary staff API403; draft create201/public404; local PNG upload201; saved/published revision and public200; stale revision409; public limit1 paging; unpublish200/delete204/public404 cleanup. Only the synthetic verification article was deleted; seeded articles remain.

### Dashboard Gate

Full six-file/route/container/query/model review completed; no state owner/hook/dependency changes. Focused lint/whitespace and serialized typecheck pass. Browser verified model URL selection (user registry → seven rows), Compact/Comfortable restoration, no-records/analytics hidden for the admin account, error/Retry, bounded Loading Workspace Data, and populated-user metrics/two records/chart sections. At 390px the Records scroller is 278px wide with 483px scrollable content and document width remains 390px. Desktop chart/header/metric composition visually inspected.

### Onboarding Gate

Reviewed all seventeen files/new props models and direct route/gate/proxy/container callers, full normalized diff, retained hook callbacks, and corrected Stepper contextual union typing. Focused lint/whitespace pass; serialized project typecheck passes. Browser: incomplete account enters Profile, blank first name focuses validation, save advances, reload resumes Preferences, dirty preferences disable Back, timezone popup fits 390px and Escape restores trigger focus, saved choices appear in Review, Finish Setup follows allowed `/feature-requests` return path. No document overflow at 390px. HTTP: invalid-shaped completion400; correctly shaped out-of-order completion403; incomplete protected feature API403. Demo recovery intentionally remains available. Completed only the isolated seeded onboarding account; no live calls.

### Engagement Gate

Full eighteen-file normalized diff, new independent input/page/props models and callers reviewed. Preserved timestamp evaluation before named like-count filtering. Focused lint/whitespace and serialized project typecheck pass. Browser: like/save/four-star update, clear-rating safe focus and successful clear, restore like state, saved-list search/no results/clear, removal safe focus/success/empty, 390px no overflow, signed-out loading then account prompt with encoded article return URL. HTTP: anonymous401, draft target404, saved published target200, unpublished target becomes null without exposing metadata, unavailable save removal204, synthetic target cleanup204. Seeded articles unchanged.

### Settings Gate

Reviewed all eleven files/new models, provider and route/library/shell callers, normalized diff and unchanged CSS/token/catalog data. Focused lint/whitespace and serialized project typecheck pass. Browser verified Blueprint/Light persists after reload; Reduced motion DOM attribute; keyboard Brightness 64→65 with matching progress; local notification switch/toast/reset; live project draft retained when changing theme; shell toggle; 390px no overflow. Restored the original Dusk/Dark/Follow Device Settings and default preview values. Demo notification/analytics explanations inspected without permissions or external events.

### Auth Gate

Full ten-file normalized diff/new models and login/signup/onboarding callers reviewed, including focused demo-option composition. Focused lint/whitespace and serialized typecheck pass. Browser: invalid sign-in and signup render inline errors without clearing visible name drafts; password remains masked; external redirect falls back to Dashboard after valid sign-in; signup links preserve encoded internal return path; disposable demo signup completes onboarding and arrives at `/saved`; 390px signup has no overflow. Existing auth catch ordering calls focus while inputs are still disabled before pending is cleared; browser focus was BODY after failure. This ordering is identical in HEAD and was preserved, not counted as a migration success or fixed incidentally. Exact credential values were not included in verification output. The disposable signup is reserved for Account Tools cleanup.

### Dev Settings Gate

Reviewed all five module files, direct route/API/container/guard contracts and full normalized diff; the settings update remains returned without await. Focused lint/whitespace pass; no module diagnostics in serialized TypeScript runs. Browser checked invalid -1 latency with aria-invalid and disabled Apply, dirty latency safe-navigation cancellation retaining 50, Empty update and Populated restoration/toast, reset safe-focus/cancel, and 390px no overflow. Earlier module gates exercised bounded loading/error scenarios and preset switching. Live runtime was not enabled; shared reset verification passed after the disposable-account cleanup.

### Account Tools Gate

Reviewed all 51 files, complete normalized diff/new models and direct callers. Corrected independent HelpSection, DeliveryFilterValues, LegalItem and FAQ section models. Focused lint/whitespace and serialized TypeScript pass. Browser verified deletion safe focus, exact-email/acknowledgement gating, cancellation and successful removal of only the disposable signup, redirect to login and subsequent login401. Devices: owned seeded rows, empty disposable account, search/no results/clear, removal safe focus/cancel. Help: FAQ expansion and legal panels; superadmin deliveries: read-only attempts and invalid-UUID inline validation with focused field. Narrow screens remain 390px without document overflow. HTTP confirms ordinary delivery403, foreign-device delete404, and token-free device response keys. Runtime literal differences are explained by canonical enum reuse and reused identical desktop/mobile action helpers; hooks/dependencies and await counts are unchanged.

### Component Library Gate

Reviewed all 40 source/model files, full normalized diff and stable module-scope preview children. Focused lint/whitespace and serialized TypeScript pass. Runtime literal, hook-owner/dependency and await-count audit has no differences. Browser verified 23-family catalog/search/no-results/clear, preview heading focus, typed description retained across next/previous preview, local upload failure/retry/completion, bulk partial failure retaining the failed selection, confirmation safe focus/cancel/reset, and desktop table/mobile list alternatives. No document overflow at 390px. No files or notifications were sent externally.

### Experience Gate

Reviewed both files, all direct route callers and the complete original screen/section extraction. Runtime literals, hook owners/dependency arrays and await counts are unchanged. Focused lint/whitespace and serialized TypeScript pass. Browser verified section navigation, alert/sheet safe focus and dismissal, exclusive FAQ expansion retained across scroll and viewport changes, motion disable/default restoration, and desktop/narrow content. Document width is 390px at the narrow viewport. Scroll listeners, observer registration and animation-frame cleanup remain in the original screen effects. No product copy or style tokens changed.

### Shared Models, Queries, Utilities, And Containers Gate

Audited the complete model, error, utility, query, config, library, store and container slice. Split independent sort direction/demo scenario/store state/density/schedule-input models and each domain error while retaining compatibility exports and class identity. Related schema/type/input declarations remain together. Full normalized non-layout diffs reviewed; return locals preserve call/await/closure scope, query configuration and History API behavior. Focused lint, serialized TypeScript and whitespace checks pass. Existing route/module gates cover consumers; final integration repeats directory navigation, session errors and density behavior against the complete shared source.

### Shared Services And Demo/Live Adapters Gate

Audited all 86 service files and their direct module/container/route callers. Reviewed every normalized code diff, explicit operation-specific MARK labels, method-interface grouping, model extractions and media/notification/privacy composition. Split request options/context, demo paging/password records, notification options, profile transport and independent props; retained narrow exports. Scoped lint, serialized TypeScript and whitespace pass. Runtime literal, hook-owner/dependency and await-count audits have no differences. Browser verified local demo notification opt-in/disable without native permission, reset safe focus/success, recreated current session and restored seeded chat data. Demo remains isolated from Firebase, Socket.IO, Messaging and Amplitude. Production API smoke repeats proxy and permission boundaries after route integration; no live integration is asserted.

### Routes And Proxy Gate

Reviewed all 47 maintained route source files plus proxy, complete normalized diffs, extracted input/route-props models and current installed Next route/cookie/page documentation. Async cookies/params, reserved exports, route strings, headers, cache behavior, live refresh retry and permission/onboarding checks are unchanged. Thin route files remain route composition. Exact MARKs cover concrete handlers, forward helper and HTTP aliases. Messaging worker text received layout/braces only; demo endpoint remains empty JavaScript. Focused lint/whitespace and serialized TypeScript pass. Demo HTTP: login200/public token-free projection; users/feature/dashboard/devices200; anonymous401; restricted deliveries403; cross-origin session mutation403; malformed path400; invalid auth400; profile refresh200; public blog200. Browser public article renders correctly at 390px. No live integrations exercised.

### Providers, Presentation, And Themes Gate

Audited all provider/presentation/theme files and new independent context, queue, configuration, props and CSS-variable models. Full normalized code diffs and direct consumers reviewed. Provider nesting, hook owners/order/dependencies, return promise awaiting, guard re-entrancy, overlay occupancy/queue advancement, listener/timer cleanup, theme values and DOM remain intact. Focused lint/whitespace and serialized TypeScript pass. Provider/presentation runtime literal and hook/await audits have no differences; embedded theme and messaging scripts compare structurally equal after normalizing whitespace and control-flow braces. Browser verified link/App Back safe focus and draft retention, theme Light persisted through reload, restored Dusk/Dark, reduced-motion toast and restored system preference. Native Browser Back from a dirty profile after a canceled link confirmation returned to Users in this browser; temporarily loading the original three guard/history implementations reproduced it exactly, and all migrated files were restored byte-for-byte. This pre-existing/tool-path limitation is recorded separately and is not counted as a passing guard flow. No speech/microphone permission requested.

### Shared UI Gate

Reviewed all 216 original component/control/layout/helper files, the full normalized runtime diff and all 109 independent extracted models, plus direct consumers. Canonical props, discriminated table selection contracts and compatibility exports are retained. Hooks, state ownership, dependency arrays, awaits, runtime literals, keys, markup, class names and CSS values are unchanged. Review caught and corrected one Combobox event-local lookup before acceptance. Focused ESLint, serialized TypeScript, whitespace and preservation audits pass. Demo browser: Combobox selection/blur reversion/clear/disabled/error/retry; table page selection/partial failure retaining only failed selection at desktop and 390px; bounded calendar popup/inclusive range/return focus; keyboard slider step and range bounds; multi-select limits; Markdown current draft preview and undo; upload loading/failure/retry/completion; alert/sheet safe focus/dismissal; nested Select first-Escape popup dismissal and second-Escape dialog dismissal returning to the opener; mobile shell navigation and App Back draft retention. Defaults and local examples restored. Narrow document has no horizontal overflow. Existing baseline auth/native Browser Back limits remain as recorded above. No live requests or native permission prompts.

### Tooling, Configuration, And Catalog Gate

Reviewed maintained root configuration, all source-check scripts, six focused standards rules, the existing title-case rule and the complete strings diff. All maintained JS/TS now receives standards lint without rollout exclusions; existing Next/copy/color/shared-control/Tailwind checks remain enabled. Source scanners retain recursive behavior after deliberately avoiding result-name shadowing. Strings keys and output literals, CSS values, package dependencies and application configuration values are unchanged. Exact switch-body padding is covered by the existing block rule. ESLint owns code; non-code Prettier excludes generated/code files and embedded Markdown code. Project check passes with zero warnings. Canonical formatting idempotence, production build and production smoke passed as recorded above.

## Cupertino theme and value controls — November 2, 2026

- Added the selectable macOS / iOS (`cupertino`) light/dark preset and eight shared controls: Slider, RangeSlider, ProgressBar, ProgressRing, NumberStepper, Meter, ActivityIndicator, and Skeleton. Existing switches and segmented selections consume the optional theme control roles. No default preference was changed.
- `npm run check` passed: zero-warning ESLint, route-aware TypeScript, Next.js editor diagnostics, centralized strings, semantic colors, shared-control ownership, and Tailwind class checks.
- `DEMO_MODE=true npm run build` passed, generating all 31 static pages and compiling all application routes. `git diff --check` passed. No tests were written or Xcode builds run.
- Browser verification used the existing local demo server at port 3001 and a demo account. Checked Apple light/dark rendering, 390×844 narrow layout without document overflow, single/range/vertical sliders, arrow/Home/End interaction, invalid input association and error clearing, numeric clamp from 99 to 12, disabled bound/read-only buttons, local progress interruption/retry/completion, indeterminate ARIA values, and saved reduced motion (computed animations were `none`).
- Verified Blueprint's square track/thumb geometry and Portal's original 10px thumb corners, theme persistence after reload, and the shared specimens on Appearance. Restored the browser's original Arcade/light/system-motion preferences and cleared the temporary viewport override. The preview made no live backend, analytics, messaging, or notification calls. Desktop screenshot: `/tmp/portal-cupertino-controls.png`.
- Official `designmd lint DESIGN.md` returned zero errors and three existing orphaned-token warnings. The supplemental strict premium audit returned 39 heuristic flags; 37 refer to existing patterns and two flag NumberStepper's context-wired decrement/increment buttons. Their React Aria slot actions, numeric bounds and disabled behavior were verified in the browser. The audit does not understand these context-owned actions, shared Select wrappers, or shared textarea styling; it is not a clean compliance result. Full JSON evidence: `/tmp/portal-cupertino-audit.json`.

| Design rule                                      | Evidence                                                                                                                                                                                                       | Reconciliation                                                                                                                      |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Preset objects own appearance                    | New optional control roles compile through existing `--portal-*` registrations                                                                                                                                 | Matched; no theme-ID branches in consumers                                                                                          |
| Six selectable identities                        | Seven registered identities after this addition                                                                                                                                                                | Updated theme inventory and canonical ownership documentation                                                                       |
| Existing Portal prose mirrors its preset exactly | The pre-existing DESIGN frontmatter lists background `#f7fafb` and text `#111827`; the current Portal object uses `#f3f7f7` and `#17252b`, with other baseline differences in selection opacity/sidebar radius | Recorded existing drift; preserved the current Portal implementation and prior baseline documentation while adding a separate theme |

These are local component/demo checks. They do not establish complete equivalence with native Apple widgets, a cross-device assistive-technology certification, or live integration correctness. See [value controls](VALUE_CONTROLS.md) for APIs and ownership.

Verified locally on October 4, 2026 with Node 22, Next.js 16.2.10, React 19.2.4, and `DEMO_MODE=true`. No test files were written and no Xcode builds were run.

## Static and production checks

- `npm run check`: ESLint, Next.js route type generation, TypeScript, and the display-string check pass.
- `DEMO_MODE=true npm run build`: optimized Turbopack production build passes, including the backend proxy, authentication routes, and Messaging worker route.
- Frontend Design Premium static audit in strict mode: no findings.
- `git diff --check`: no whitespace errors.
- Installed versions match the requested exact Next.js and React versions. Source has no Firebase Auth browser SDK, Firebase Admin, frontend Sentry, or old workspace package imports.

The string check is a guard against inline display copy, including default messages and loading labels. Review dynamic copy and third-party content as described in [STRINGS.md](STRINGS.md); it is not a substitute for localization review.

## Manual workflows

| Area                  | Observed result                                                                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Demo login            | Seed credentials sign in; the public response contains user information and expiry without Firebase tokens.                                                                                     |
| Demo signup           | A new account can sign up, edit its own profile, and sign out.                                                                                                                                  |
| Profile               | Saving through the browser uses `PUT /users/:id`, refreshes the public session, and displays the shared success toast. A different account receives 403 when attempting the same user's update. |
| Feature requests      | Browser creation persists across reload. Editing and deletion of the verification record succeed. A different account cannot read that record.                                                  |
| Chat and alerts       | A sent demo message survives reload. Simulated alerts use the shared, dismissible toast. Empty messages receive 400.                                                                            |
| Session refresh       | An expired demo access token refreshes server-side, reissues the encrypted cookie, and returns no private tokens in JSON.                                                                       |
| Request boundaries    | An unauthenticated backend request receives 401. A mutation with a foreign Origin receives 403.                                                                                                 |
| Integration isolation | Demo settings explain disabled analytics and simulated notifications. The demo Messaging worker has no live configuration or code.                                                              |
| Responsive layout     | Profile and Appearance were inspected at 390px; chat at 1280px. The checked screens had no horizontal document overflow. Temporary viewport overrides were removed.                             |

Temporary feature-request verification data was removed. Existing demo content was preserved. The demo server was not restarted to clear the user's active session or chat state.

## Title-case copy verification — October 12, 2026

- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` pass for the title-case catalog and lint changes.
- An in-memory ESLint check of the catalog with `Save Profile` changed to `Save profile` reports the expected `copy/title-case` error. The actual catalog remains valid; no test files were written.
- Local demo browser review covered sign-in copy, dashboard headings and table headers, navigation action names, profile field labels and the save CTA, and the shared component library's headings, controls, and feedback titles. Profile labels fit the browser's compact layout. Supporting prose, sample Markdown, demo credentials, and record content retain their original case. No profile or domain mutations were submitted.
- Live backend, analytics, and push integrations were not exercised for this copy change.

## Shared UI foundation verification — October 12, 2026

- `npm run check` passes without warnings: ESLint, route type generation, TypeScript, display strings, semantic colors, and shared UI ownership.
- `DEMO_MODE=true npm run build` passes for the component library and existing application routes. `git diff --check` passes. No tests were written and no Xcode builds were run.
- All 22 pasted Tailwind IntelliSense canonical-class diagnostics in Select and MultiSelect were addressed. Production browser inspection confirms the canonical classes generate selected backgrounds/text, keyboard focus outlines, trigger-width popups, themed borders, and overlay shadows.
- `npm ls react-aria react-aria-components` confirms React Aria Components 1.21.1 shares the single React Aria 3.52.1 dependency. The direct dependency is pinned exactly; upgrades must retain a shared PortalProvider context.

| Area                   | Observed demo result                                                                                                                                                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Component route        | Demo sign-in reaches the protected component library. One page h1 and one component scroll legend; the duplicate section dropdown is removed.                                                                                                  |
| Stepper                | Horizontal stages share a row; vertical stages share a column. Selecting a stage synchronizes both specimens' complete/current states. Labels fit at 390px and 1280px with no horizontal document overflow.                                    |
| Theme states           | Blue selections use the same surface blend across tiles, chips, and listbox options: 8% in light mode and 14% in dark mode. Section-card hover uses the shared accent/surface token. Success, warning, and error retain their semantic colors. |
| Motion                 | Saved Reduced motion survives reload and removes indicator/button transitions. Four-choice segmented controls use the authored Select at compact widths; two choices retain their capsule.                                                     |
| Mobile navigation      | At 390×844 the menu fills the viewport, focuses its close action, and restores the opener after Escape.                                                                                                                                        |
| Select and MultiSelect | Selecting two MultiSelect options gives both the themed fill; keyboard movement shows a visible brand outline. Clearing selections returns the placeholder. Popup shadows and borders render after the canonical-class cleanup.                |
| Modal popup            | At 390×844 the Select popup stays inside the dialog and its focus scope, fits the trigger and viewport, and closes on the first Escape while the dialog remains open. The next Escape closes the dialog and restores Open Dialog focus.        |
| Directory preview      | An unmatched local search shows the empty state; clearing the search restores rows.                                                                                                                                                            |

Verification used local demo data. Temporary selections were cleared, preview appearance was restored, and viewport overrides were reset. No live backend mutations, analytics events, notification permission prompts, or assistant-generation integrations were used.

### Supplemental audit limitations

The Frontend Design Premium strict text audit reports 17 findings in this component-based implementation: nine authored `<Select>` usages misread as native `<select>`, seven composed/prop-forwarding actions it cannot trace, and one shared TextArea whose inherited `resize-none` is not visible at its caller. These were reviewed against the shared implementations and manual workflows; the report is not a clean audit. The repository's TypeScript-based shared UI check passes and distinguishes component identifiers from native elements.

The supplemental DESIGN.md linter reports no errors and three unused-color warnings for the documented text, muted, and border roles. Runtime CSS remains canonical; these entries record the accepted palette rather than generate utilities.

## Editor warning cleanup — October 12, 2026

- `npm run check` now fails on any ESLint warning, Next.js editor plugin diagnostic, or non-canonical Tailwind class. It passes with zero warnings. `DEMO_MODE=true npm run build` and `git diff --check` pass.
- Tailwind classes were rewritten only to the canonical form reported by the project's own design system. A comparison against `HEAD` confirms each file's class lists are unchanged apart from those rewrites. Replacements that resolve through theme variables use equal values: `--radius-3xl` is 1.75rem, `--spacing` is 0.25rem, and `--container-3xl` is 48rem.
- Route `metadata` exports are typed as `Metadata`. Barrel-exported interactive components keep `'use client'` and declare named props interfaces. Two preference providers, `useReviewedDraftAssistant`, and three client-only sub-parts dropped the unneeded directive.
- A demo production server returned 200 for sign-in, signup, and all protected routes after demo sign-in, and 404 for the server-rendered not-found page, with no server errors. Interactive overlay and selection behavior was not re-exercised in a browser; these changes are type-level, directive, and CSS-equivalent class edits.

## Live integration limits

Firebase REST authentication/refresh, backend provisioning and authorization, Socket.IO ticket issuance/broadcasts, browser permission/device registration, FCM foreground/background delivery, and Amplitude event delivery require real configuration and backend endpoints. Those external flows were not exercised. No production analytics events or push permission prompts were triggered.

The live backend must implement [BACKEND_CONTRACT.md](BACKEND_CONTRACT.md) and [REALTIME.md](REALTIME.md). Demo state is process-local and resets on restart; it is not durable or shared across replicas. Production rollout should verify these integrations in a configured staging environment, including multi-instance refresh behavior and notification cleanup.

## Component Families And Catalog — November 3, 2026

Added Avatar/AvatarGroup, UploadField/FileList, DataTable selection/BulkActionBar, Combobox, and DateRangePicker, with independent public models and shared-library exports. Replaced the continuous component page with a searchable, categorized catalog and focused stateful previews. Cards share the same left inset and have no New chips. Switches share the interaction-only checkbox/radio pop and halo, including the saved/device reduced-motion rules.

- `npm run check` passed: ESLint, route-aware TypeScript, Next editor diagnostics, copy, semantic colors, shared controls, and canonical Tailwind classes. `DEMO_MODE=true npm run build` passed. `git diff --check` passed. No tests were written.
- Demo browser checks covered catalog search/no-results, category Back/Forward restoration, focused previews, avatar image fallbacks and the overflow people popover, upload type/size rejection, local progress/failure/retry/completion/cancel, combobox keyboard selection and Escape restoration/clear/no-results/remote error/retry, range calendar opening/selection/clear, and mixed table selection with explicit all-results scope and partial-failure retention. The destructive preview opened the shared confirmation with the safe action focused.
- Desktop and 390px phone layouts were inspected. The mobile catalog and selection example had no document horizontal overflow. The open range calendar remained inside the phone viewport. All 23 catalog cards measured the same 21px text/icon inset in the inspected theme. Toggle computed animation names changed from none on initial checked render to the shared pop/halo after interaction. Light and dark rendered states were inspected; this was not an exhaustive seven-theme or screen-reader audit.
- The supplementary generic design auditor was stopped after exceeding a 20-second bound; no clean result is claimed from it. Repository-owned checks and the browser observations above are the verification evidence.
- Upload transfers and remote searches in the showcase are local simulations. No live backend writes, analytics events, push permission prompts, or external uploads were performed. Consuming domains remain responsible for server validation, cancellation/stale results, bulk scope/authorization, and real transfer behavior.

## Project Foundation, Chat, Jobs, And Interaction Refinements — November 3, 2026

- Integrated conversation chat, an owner-scoped job queue, project initialization, dependency maintenance, uniform protected-page widths, theme-owned avatar/switch shapes, and configurable overlay entrances. All new display copy remains in `src/strings.ts`; independent models and component props are split near their owners.
- `npm run check` passed with zero warnings, including route-aware TypeScript, Next editor diagnostics, strings, semantic colors, shared controls, and canonical Tailwind. The canonical code formatter's second pass left source unchanged. `DEMO_MODE=true npm run build` passed on Next.js 16.4.5. `git diff --check` passed. No test files, worktrees, or Xcode builds were created/run.
- `npm audit --omit=dev` reports zero vulnerabilities. The full high/critical gate passes; 16 moderate development-tool findings remain documented in [dependency maintenance](DEPENDENCIES.md). Weekly audit and Dependabot files are configured but were not executed on GitHub from this local task.
- Manual demo HTTP workflows verified shared group visibility across two identities, nonmember message/file denial, author-only edits/deletion, attachment content, idempotent sends, and archive state. Job workflows verified202 enqueue, duplicate request identity, foreign-owner404, failure without browser polling, retry of the same job, stale-attempt409, and success with retained attempt history. Only synthetic verification records were changed.
- Initializer verification used disposable fixtures: all four profiles, guided terminal setup, dry runs, demo/live environment output, package/lock slug consistency, private environment permissions, protected reruns, local image validation, symlink refusal, credential redaction, generated-source lint, and rollback after a simulated filesystem failure. The actual project environment/configuration was not initialized.
- Browser review verified outgoing Shift+Enter delivery appears in67 ms while the demo response simulation deliberately waited five seconds. The pending item was visible before the server response. Normal responses were restored afterward. The one-line composer, shortcut hint, compact reaction menu, grouped details, and responsive chat presentation were inspected.
- Development traces exposed the artificial Loading scenario's approximately2.5-second delay. Normal demo reads sampled7–14 ms and recent development request spans had a16 ms median. Active simulations are now visible in the shell, with a non-destructive Use Normal Responses action.
- At2701px desktop width, main content measured2418px before and during a dialog with body margin-right0. At664px narrow width, alert and sheet previews retained653px main content width and margin-right0; computed entrances were `ui-dialog-enter` and `ui-sheet-enter` at0.42s. Both opened with the safe Cancel action focused.
- The supplemental generic frontend auditor exceeded its bounded run and was stopped without a completed report. No clean generic-auditor result is claimed. Repository-owned checks and observed manual flows are the evidence.

Live chat storage/events/private media, durable backend job workers, Firebase authentication, realtime/push delivery, and analytics were not exercised. Demo records and uploads remain process-local and reset when the development server restarts. The stopped development server was restarted during this work; seeded fixtures were reloaded.

## Feature Module Generator — November 22, 2026

- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed for Portal. Disposable clones with generated collection routes also passed the project checks and production build.
- Generated `projects` and `purchase-orders` together, including in an initialized project with empty navigation. A later initializer run selected only Projects. Its pages and API returned 200. The disabled collection was absent from the menu and returned 404 for list, create, detail, and API reads.
- Dry runs preserved the registration files and created no module directory. Duplicate names, existing public and protected routes, invalid slugs, and conflicting navigation IDs stopped before writing. Two simultaneous runs for the same name produced one complete module.
- Browser checks covered sign-in with a preserved destination, creation by keyboard, invalid-field focus, editing, reload persistence, search, no matches, clearing search, and both outcomes of the unsaved-draft dialog. At a 390px viewport, the directory used mobile rows and its document width was 390px.
- Demo API checks covered search, paging, validation, response simulations, and account isolation. A different account received 404 for both reading and editing a private record. Resetting one account kept another account's records. A global reset cleared the new records and invalidated the previous session. Live storage and authorization require the backend implementation described in the [generated contract](MODULES.md#generated-live-api).

## Template Design, Accessibility, And Privacy — November 27, 2026

- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed.
- Chromium showed field-specific auth errors and first-invalid-field focus. A credential failure produced a form alert, preserved entries, and returned focus to Sign In. At 320px the consent surface stayed in flow and preserved focus on the chosen action. Verified public notice links, versioned consent, cross-tab updates, storage failure, and demo isolation.
- The dashboard passed sampled axe checks in light and dark and used labeled mobile rows at 390px. Its country percentages exposed single meter roles. Compact changed record-cell padding from 12px to 4px. Under a delayed demo response, the User Detail card stayed 260px high and announced loading while showing four placeholders.
- Component library Back and Forward restored the previous specimen and category in one step. The delivery filter accepted a padded UUID and applied its canonical value. Chat search accepted surrounding spaces and returned focus after clearing. Synthetic IME composition preserved the draft. Shift+Enter sent the same draft to the local demo after composition. Touch targets and sheet dismissal, regrabbing, Escape, reduced motion, and safe areas were checked in Chromium with emulated input and insets.
- A local production build with a fake key and intercepted vendor requests confirmed zero analytics before consent or after withdrawal. Accepted events used allowlisted screen names and the configured EU endpoint. The identifier rotated on document reload. Vendor delivery, hosting and backend data handling, physical-device safe areas, and a full screen-reader and theme matrix remain deployment checks.

## Carbon And Primary Empty-State Actions — November 27, 2026

- `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed. The initializer dry run accepted `--theme carbon --mode dark`.
- Local demo Chromium confirmed Carbon's grayscale surfaces, jade switches and selected segments, circular top bar buttons, capsule sidebar selections, and 26px horizontal and 10px vertical button padding. Blueprint retained square buttons and its labeled Back action. The Carbon preview toast respected device reduced motion.
- With hydration scripts blocked on a saved Dark refresh, the component library used the dark shell and hid the pending picker. After hydration, Dark appeared selected. At 320px, the category popup fit within the viewport and Escape restored focus to its trigger. The catalog's primary Clear Search And Filters action restored the results.
- The Saved Items empty-state action used Carbon's accent and opened the journal. Chat Inbox and Archived exchanged the active fill and inactive outline when switched. The text-only message from the reported screenshot measured 13px above and below its text, including the border. The chat page also fit a 320px viewport.
- The full-diff review repeated the project checks and production demo build. Chromium confirmed one empty Dashboard message, a `role="status"` message during delayed Feature Request Detail loading, and specimen input retention across reload, Back, edit, Forward, and Back. In two tabs, a consent change preserved focus in the open banner. A failed save stayed visible after navigation, and selecting the same choice twice produced one write. With JavaScript delayed by 2.2 seconds, a returning visitor's saved choice kept the banner hidden and focus on Email. A stubbed transport verified that queued withdrawal and reacceptance abort old analytics requests and rotate the temporary identifier even when the final stored preference is already accepted. The supplemental pattern scan repeated its 57 baseline findings.

## Starter Audit And Parity Review — November 29, 2026

The import and deprecation scans covered 1,164 application TypeScript files. Eleven files were outside the route import graph. The seven feature entry points expose reusable APIs, and the four media files implement documented reusable image controls. All eleven were retained. The cleanup removed unused implementation helpers, duplicate handlers, stale copy, and deprecated Zod calls. The remaining deprecated application calls are the three Firebase registration-token operations tied to the backend device contract. See [Firebase Messaging](REALTIME.md#firebase-messaging) and [dependency maintenance](DEPENDENCIES.md).

### Verification

- On Node 22.21.1, the full template passed `npm run check` and the demo production build. Two focused ESLint formatting passes produced identical source. The updated lockfile returned zero npm audit findings across development and production dependencies.
- A clean, temporary copy passed `npm ci`, applied the minimal preset, and generated a Work Orders module. Its checks and production build passed. A browser sign-in showed the configured navigation and saved a new record. Local HTTP reads confirmed search and rename, a 404 for another account’s record, and a 404 for the disabled Feature Requests API.
- In the full demo, creating, editing, and deleting a feature request updated the previously visited Dashboard. Restarting the onboarding preset cleared that account’s saved progress. Chat conversation lists, history, and the compatibility endpoint returned demo data.
- Staff image upload and byte-for-byte readback succeeded through the existing publishing URL. Ordinary user access to staff publishing returned 403. With synthetic Firebase configuration, the worker returned an empty script in demo mode and the installed SDK’s script URLs in live mode. External backend services, Firebase delivery, and hosted GitHub Actions remain deployment checks.
- All 438 sorted timezone options matched the old picker. The 253 country and region menu comparisons covered all supported countries and saved legacy values. Browser checks exercised country and timezone selection, the motion menu, and keyboard input for checkboxes, radios, and switches. Forced-colors rules received static review.

### Priorities For Reuse

| Priority                      | Portal today                                                                                                                          | Recommended next step                                                                                                                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Smaller generated projects | The minimal preset gates access, but its production build still emits Chat, Jobs, and Publishing routes.                              | Offer a fresh-project generation mode that includes selected features and their dependencies. Compare its installed package count and built routes against the full demo. [Create T3 App’s modular CLI](https://github.com/t3-oss/create-t3-app) |
| 2. Repeatable deployment      | Live authentication depends on a stable session secret and persistent SQLite storage.                                                 | Publish one verified single-host deployment recipe with a mounted volume. Its acceptance check should sign in, restart the app, and use the same session. [Create T3 App’s Docker deployment guide](https://create.t3.gg/en/deployment/docker)   |
| 3. SaaS profile depth         | Portal already supplies roles, profile management, and a dashboard. Its SaaS preset has no team invitation or subscription lifecycle. | For a paid, multi-user product, add workspace membership and invitations first, then attach billing to the workspace through the backend. [Next.js SaaS Starter](https://github.com/nextjs/saas-starter)                                         |
| 4. Localization               | Copy is centralized in one English catalog.                                                                                           | Pilot a second locale across sign-in, validation, and date formatting, with one locale selection shared by server and client rendering. [Makerkit Lite](https://github.com/makerkit/nextjs-saas-starter-kit-lite)                                |

## Motion Controls And Carbon — December 9, 2026

- The second ESLint formatting pass left the source unchanged. `npm run check`, `DEMO_MODE=true npm run build`, and `git diff --check` passed on Node 22.21.1.
- Safari loaded the complete Developer Settings library. Focused Chromium checks exercised keyboard pagination, submenu navigation, a color preset with alpha, gallery navigation and zoom, reorder and undo, and the micro-interaction specimens.
- At 375px, poll rows fit their container and the reaction tray fit the viewport. Carbon's dark surface rendered at `#090909`. Pagination retained seven page slots at desktop width and showed a compact range at narrow width. Confetti faded at staggered rates and cleared its particles. Password reveal preserved selection and respected both stored and device reduced motion.
- Demo chat accepted a reaction and downloaded `launch-notes.txt` through the authenticated attachment route. Member searches retained selections across filters. Live backend behavior remains a deployment check.

### Interaction Repairs

- Chromium screenshots confirmed that the poll fill stays inside its complete outline, pagination shows one active marker, the password stays inside the native field, and confetti is visible in motion. At 320px the poll remained within its panel, the reaction choices stayed in one row, and the compact pager advanced.
- Moving a poll vote updated all three shares. Two rapid celebrations reused one canvas and removed it after the last particle faded. Reduced motion showed the celebration confirmation immediately. Reveal preserved a selected password range and input focus before re-masking.
- In demo Chat, the latest message’s picker stayed inside the visible scroll area and selected Love by pointer. The persisted reaction appeared on the message.
