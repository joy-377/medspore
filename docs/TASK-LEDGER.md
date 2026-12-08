# Task ledger

| Scope | Status | Evidence and future owner |
|---|---|---|
| Phase 0 audit | Completed | [Audit](BASELINE-AUDIT.md), pinned to `93fdc57`. |
| Phase 1 engineering foundation | Completed and approved | Checkpoint dated 2026-12-07 on `medspore-v2-premium`. Integrity gate, documentation and regression tests verified locally. Phase 2 awaits separate approval. |
| Reusable Codex skills setup | Installed in the development checkout | [Reviewed skills and reuse instructions](AGENT-SKILLS.md). Draft PR integrity verification tracks the published development head. |
| Design system | Awaits approval | Token and component pilot with mobile and accessibility checks. |
| Redesign, solved library, SEO and release | Future | Separate approval, editorial and external verification gates described in the audit. |

## Phase 1 checkpoint

The local release check and 22 render smoke checks, four route-gate tests and five Chromium tests passed. Image hashes, MCQ fingerprints, subject counts and route baselines matched. All 505 files from the temporary build matched the checked-in output. The GitHub Actions integrity workflow is configured for pull requests and manual dispatch, so a push to the development branch alone does not trigger it.

## Known baseline defects

| Defect | Exact scope | Handling |
|---|---|---|
| Duplicate normalized options | 30 permanent IDs | Phase 0 ID list in `tools/baselines/known-question-defects.json`. Review with an authorized editor. |
| Incomplete subtopic fields | 266 permanent IDs | Same manifest. Requires taxonomy and progress compatibility review. |
| Broken static topic links | `/subjects/radiology/` → `/topics/radiology/12/`, `/subjects/surgery/` → `/topics/surgery/16/` | Known Phase 0 targets. Correct under an approved route/SEO task. |
| Home horizontal overflow | 26 px at 360 px and 11 px at 390 px | Browser tests prevent increases. Design system phase owns layout correction. |

Existing defects remain baseline findings. Integrity failures outside the known exceptions block the gate. Changes to protected data or existing public URLs require explicit approval even if intended as defect fixes.

## V2.4 local review checkpoint · 8 December 2026 (IST)

Base `d7bfef6b168b` on `medspore-v2-premium`. The branch and workspace were clean, the remote branch matched, and no stash or previously named Phase 2 review archive was available. The reported 75-question / seven-URL pilot was not recovered. No existing route, image, question, article data, protected pack or fingerprint was dropped.

| Surface | Checkpoint | Resume point |
|---|---|---|
| Shell, dashboard, subjects | Implemented with compact blue hero, 19 pastel cards in both themes, original SVG artwork, working study links and persisted progress | `css/premium.css`, `js/features/home.js`, `js/components/layout.js`; follow up with owner visual review and expanded device/accessibility coverage. |
| Practice, Daily Dose and exams | Implemented central workspace and overlay navigator, early navigation, expanded rationales, post-answer/review metadata, daily positions, clear/flag controls and submission persistence | `js/features/practice.js`, `js/features/tests.js`, `js/core/storage.js`; test fixed mocks across real section rollover, warm-cache upgrade and signed-in resume. Existing exam dates and packs are preserved. |
| Custom QBank, mock selector, insights, library and settings | Implemented nested selections, validated count and decimal marking, available count, fixed test list/status, last-seven-day analytics and saved/mistake test transfer | `js/features/qbank.js`, `js/features/tests.js`, `js/features/profile.js`, `js/features/library.js`; verify current official bulletins before adding FMGE or making official-format claims. |
| Sharing and notifications | Implemented stable numeric links and a local four-option story renderer for text MCQs. Image exports remain on review hold. Escaped notifications from stored messages. Existing app inbox and opt-in device setup retained | `js/services/sharing.js`, `js/services/notifications.js`; native share, permission/revocation, consent, Firebase delivery, accessibility devices and live behavior remain unverified. |
| Static library and indexing | Implemented gated HTML generator, deterministic pagination and synthetic coverage tests. Zero records approved for new publication. Original 490 sitemap URLs preserved. Repaired two dangling topic links via filtered practice | `tools/build-solved.mjs`, `tools/solved-eligibility.json`, `tools/build-content.mjs`; recover any original pilot first, then attach independent medical, rights, and privacy evidence for the next reviewed batch. No empty public library route was created. |
| Editorial, privacy and AdSense | Improved correction policy, conducted structural and representative article audit, recorded owner release gates | Audit outcome is in the local V2.4 review package. Independent clinical review, rights/consent, first-party account and live fetch checks are release blockers. |

Checkpoint stays local. Existing draft PR #7 and remote development branch contain the earlier work only. The working changes and review package are the handoff for this checkpoint. No publication, merge, live settings change or account submission is authorized.

## V2.4 extended local checkpoint · 8 December 2026 (IST)

| Surface | Verified local result | Remaining gate |
|---|---|---|
| Homepage and learning | Refined white-coat artwork, 19 separate pastel identities with tested label contrast in both themes, real weak-topic recommendations, and a date-linked Daily Clinical Pearl. Browser checks cover complete and partial Daily Dose and account-free persistence. | Physical-device and screen-reader acceptance, and any future confidence tracking that would require collecting new data. |
| Assessments and PWA | Decimal and negative marking with unattempted items, resumable fixed mock section rollover, text-share PNG and clipboard, worker activation, prior subject-cache retention and warm offline progress passed. | Live Firebase sessions and delivery, fresh-device install prompts, native shares, and official current examination patterns. |
| SEO, crawl and build | 1,890 protected HTML paths, all 490 existing URLs verified by exact anonymous loopback GET, zero broken sitemap-page links, and default/split sitemap coverage equivalence. All 505 generated files matched the checkout. | Validate authorized Cloudflare and Google production responses, then review the draft candidate on the approved release workflow. |
| Editorial and publisher readiness | 200 article records triaged and existing references surfaced. The no-JavaScript article directory is grouped under its nine existing categories. Solved publication requires independent evidence against an exact question fingerprint. Queue contains 296 held items, 37,693 pending manual review, zero approved items. | 23 articles prioritized for clinical review, plus broader sourcing, rights, privacy and consent review. The earlier 75-question pilot remains unavailable. |
| Protection and handoff | 8,023 existing asset hashes, 37,989 question IDs and fingerprints, attribution and mappings, and 19 subjects passed. Local validation included 22 render checks, 8 Node unit cases, 7 route parser cases and 11 Chromium regressions. | Draft PR #7 GitHub and Cloudflare checks are green for `d7bfef6b168b` only. Working changes remain local. Review the build, editorial queues and screenshot evidence before authorizing a push or deployment. |

Next authorized action is owner review of the source patch and independent clinical, rights, privacy and live-fetch evidence. The [release guide](RELEASE-READINESS.md) records the repeatable commands and rollback procedure. No protected data, images, live configuration, release, or account submission changed.

## V2.4 final development gates · 8 December 2026 (IST)

The prior 360 px hosted failure was reproduced with DejaVu Sans and traced to the homepage article tile's implicit grid column. The scoped fix passed the original hosted browser workflow on `df1de8640139`. The later candidate adds regression coverage for library-to-QBank filters and no-JavaScript rendering of the two revised articles. The [release-gate record](V2.4-RELEASE-GATE.md) documents the recovered image-audit decisions, fingerprint reconciliation, remaining clinical review, and production and AdSense checks. No new solved material is eligible for publication.

## V2.4 completion candidate · 8 December 2026 (IST)

Base `5540b8064b46`. Added 19 shared subject revision guides, six expanded topic pages, and crawlable study guidance on existing notes, flashcards and PYQ availability routes. Fixed the static not-found message, scoped noindex to preview hosts and added dates for seven substantive article changes. All 490 sitemap destinations remain.

All 23 priority articles carry a prominent review status. Five emergency articles retain their URLs and review prompts while unsourced protocol text and treatment quizzes are withheld. Two previously revised articles had superseded instructions in unused public JSON fields, which were removed. Original sources were preserved for owner review, and the updated worker blocks stale article copies from older fallback caches.

The versioned RC1 report records 32,414 baseline and 5,575 expansion questions. Current IDs and hashes still reconcile to 37,989. The separately named approved/rejected packages, expansion ledger and reconciliation scripts were unavailable. Keep the solved eligibility ledger empty until attributable current-record decisions can be matched. Production release, Search Console, AdSense, independent review and live account testing remain gated.

## Targeted technical handoff · 8 December 2026 (IST)

Base 250fb422dd0c. Focused on final matrix units 08, 19, 20, 24, 25, 27, 29, 44 and 45. The menu retains keyboard focus while open. Filtered offline study URLs can use their downloaded shell, and subject refreshes replace mutable shell resources. Native share failure now has copy and selectable-link fallbacks. Device registration checks that the account has stayed the same. The FMGE configuration validator is staged with no active official preset or PYQs. The read-only MCQ reconciliation command reports structural holds and exact fingerprint and asset matches without changing publication eligibility. The owner package carries the clinical record comparison and external verification checklist.

## Final website engineering pass · 8 December 2026 (IST)

Base 7bf559aa18f9. Whole-subject QBank counts no longer wait for catalogue data where registry totals give the exact count. Exact filtered pools and actual test generation still use catalogues. The direct QBank page preloads its module and the Generate control prevents overlapping submissions while showing preparation state. The app retains specific direct-page metadata and updates canonicals, indexing directives and titles during internal navigation. Trust links and the active-page state are accessible from the shell. The [website release checklist](WEBSITE-RELEASE-CHECKLIST.md) separates preview review from editorial and external account verification.

## V2.5 development candidate · 8 December 2026 (IST)

Continued from `542d21031979`. The V2.5 work uses the original ECG/cross mark and hero artwork, adds a styled no-JavaScript entry, preserves the 19 home subject cards, and applies shared accents to the home, study workspace, Custom builder, Exam Centre, Insights and account surfaces. The exact continuation instructions and release gates are in [MEDSPORE-PROGRESS.md](../MEDSPORE-PROGRESS.md).

## V2.6 owner preview · 8 December 2026 (IST)

Owner-reference homepage and navigation, lighter metrics, Daily Learning, study flows, levelled QBank panels, improved Exam Centre and Insights, contextual settings and guest reminder. The static homepage shares the hero and subject markup with the app. Protected content, the canonical host and the eligibility ledger are preserved. See [the V2.6 review guide](V2.6-REVIEW.md) and [checkpoint](../MEDSPORE-PROGRESS.md).
