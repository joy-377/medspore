# MedSpore V2 · Phase 0 baseline audit and development blueprint

## A. Executive summary

Keep the existing static HTML and ES module architecture on Cloudflare Pages for V2. The release builds, its 37,989-question bank reconciles to the expected totals, and all local sitemap destinations exist. Guest Daily Dose answer persistence and warm offline home loading passed in Chromium. The current repository is a sound development base. Production release readiness still depends on operational, editorial, accessibility and browser verification.

The largest opportunities are a genuinely readable solved MCQ library, fixing home-page overflow on narrow phones, and protecting data and images with repeatable comparisons in CI. Before authorizing a public solved library, triage the 30 records with duplicate normalized options, 266 records with incomplete subtopic fields and rights metadata gaps. Those findings do not establish that the content is medically wrong or unlicensed. The existing workflow’s ability to write directly to the branch is a release-control concern.

## B. Environment verification

- GitHub origin `joy-377/medspore` responded to a read-only lookup. Remote `main` and local `work` resolve to `93fdc57ef4b07df16bcf915a0c293d29993801b7`. The working tree is clean. There are 11,096 tracked paths.
- The current published configuration contains all 13 Mandatory MedSpore Protection Rules. The environment reports restricted networking, port 3000 configured for HTTP preview, zero runtime variables and zero secret bindings. No SSH portal was listed. Owner-only preview access could not be independently verified from this environment.
- Node 24.22.3, npm 11.19.1, pnpm 11.25.0, Python 3.12.14, Git 2.56.1, curl, Chromium 156 and Python Playwright 1.62.0 are available. CI uses Node 22. The application declares no npm dependencies.
- The proxy returned CONNECT 403 for production, the Cloudflare limits documentation, Google Search and AdSense documentation, the examination authorities and public Codex Skills documentation. No destination grant was changed. If live verification is approved, use exact hosts as needed: `medspore.pages.dev`, `developers.cloudflare.com`, `developers.google.com`, `support.google.com`, `natboard.edu.in`, `aiimsexams.ac.in` and `developers.openai.com`. Verify official redirects before adding any further hosts.

## C. Exact inventory

| Subject | Text | Image | Total | Populated topics | Observed subtopic groups |
|---|---:|---:|---:|---:|---:|
| Anatomy | 1,946 | 586 | 2,532 | 10 | 86 |
| Physiology | 1,525 | 281 | 1,806 | 11 | 75 |
| Biochemistry | 1,487 | 261 | 1,748 | 12 | 74 |
| Pathology | 1,500 | 519 | 2,019 | 22 | 102 |
| Pharmacology | 1,506 | 300 | 1,806 | 16 | 72 |
| Microbiology | 1,499 | 391 | 1,890 | 15 | 71 |
| Forensic Medicine | 1,599 | 267 | 1,866 | 11 | 73 |
| Community Medicine | 1,649 | 260 | 1,909 | 15 | 82 |
| ENT | 1,006 | 315 | 1,321 | 11 | 63 |
| Ophthalmology | 1,323 | 398 | 1,721 | 12 | 86 |
| Medicine | 3,490 | 711 | 4,201 | 15 | 171 |
| Surgery | 2,900 | 525 | 3,425 | 16 | 142 |
| OBG | 2,249 | 422 | 2,671 | 16 | 105 |
| Pediatrics | 1,586 | 380 | 1,966 | 14 | 89 |
| Orthopedics | 1,347 | 395 | 1,742 | 12 | 77 |
| Psychiatry | 967 | 179 | 1,146 | 11 | 52 |
| Dermatology | 1,086 | 403 | 1,489 | 15 | 67 |
| Radiology | 1,024 | 497 | 1,521 | 12 | 59 |
| Anesthesiology | 964 | 246 | 1,210 | 10 | 51 |
| **Total** | **30,653** | **7,336** | **37,989** | **256** | **1,597** |

All subject count targets match. Subtopic groups use the observed topic and practice-subtopic key, including incomplete classifications. There are 200 distinct article slugs with generated pages, 655 explanation visuals with 2,191 references, 8,023 image assets, 1,892 checked-in HTML files and 490 unique sitemap URLs. The checkout excluding Git metadata is 1.92 GB decimal and its largest regular file is 8.47 MB. These figures describe the checkout, while the production deployment root and its effective inventory require confirmation.

The accompanying evidence includes SHA-256, relative filename, size, category, question/visual references, attribution references and raster dimensions or SVG viewBox/declared size. All 7,366 raster headers and 657 SVG roots parsed. No image binaries are packaged with the report. Question fingerprints hash parsed record JSON, including answer, explanation and taxonomy fields. Registry hashes pin attribution, identity and release manifests. Keep this exact-commit baseline beside future comparison results.

## D. Integrity findings

| Severity | Evidence and impact | Recommended action, risk and verification |
|---|---|---|
| P1 | 30 MCQs contain duplicate options after case/punctuation normalization. Examples: 21383, 21384, 21385 and 90029. This can create ambiguous practice or exam choices. | Review original wording and answer mappings with an authorized editor. High risk to scoring if changed without review. Prove permanent IDs and unaffected records remain stable. |
| P2 | 266 records lack at least one of subtopic ID, practice subtopic ID or subtopic label. The migration history is in `release-audit/taxonomy-migrations.json`. 108 observed groups have fewer than 10 questions, and the largest has 50. | Identify placeholders, aliases and genuinely small clinical topics before editorial action. Preserve aliases and test old navigation, saved IDs and attempt history. |
| P2 | Four repeated normalized stems and 27 simple number-normalized near-duplicate candidates. No repeated normalized stem plus full option-set signatures were found. | Human review with image and case context. The heuristic has false positives and misses semantic paraphrases. No automatic deduplication. |
| P2 | All image MCQs reconcile with `data/image-credits.json`, but 4,286 entries have a blank license URL. Local assets resolve. | Review source provenance, license terms, graphic/identifiable imagery and public reuse eligibility. Distinguish a named license without a URL from missing permission. Leave mappings intact pending review. |
| P1 | Historical ID coverage outside this checkout is unknown. Numeric and legacy IDs are each unique, and all current numeric lookups match `data/question-index.json`. | Treat the baseline as a forward preservation contract. Compare released IDs and sample historical URL/progress fixtures before changing routing or taxonomy. |

Across the complete bank, the automated pass found no invalid answer indices, missing stems, invalid option counts, missing explanation sections, undeclared topic labels, invalid difficulty values or missing local question/visual files. It checked presence and shape, and cannot certify explanation depth, semantic correctness, taxonomy appropriateness, visual relevance, rights, or historical IDs absent from this commit. Independent clinician and rights review are pending. Duplicate normalization flags are evidence for editorial triage.

The daily manifest contains 365 sets from 2026-12-06 to 2027-12-05, ten questions per set, two or three image questions per set and 3,650 distinct IDs. All manifest/pack orders reconcile. The helper computes UTC+05:30 dates, equivalent to current India Standard Time. Year rollover/fallback and midnight behavior need explicit tests. All 440 fixed mock packs match their declared order, contain 20–200 questions and 1–50 image items per pack, with 14,250 distinct question IDs across packs. Repetition across packs exists. Verify official patterns before changing `data/config/exams.js` (the repository currently sets NEET PG at 180/210 minutes and INI-CET at 200/180 minutes). The INI-CET configuration acknowledges the current single-best-answer data limitation.

## E. Feature inventory

“Browser-tested” means the flow indicated ran in the current local guest test. A rendered screen or smoke fixture alone does not establish functional completeness.

| Status | Features and evidence |
|---|---|
| Fully implemented and tested for the stated local scenario | Homepage and primary route rendering. Daily Dose question loading, answer selection, explanation and reload persistence. Warm offline home load. |
| Implemented but not independently tested end to end | Subject, topic and subtopic practice, text/image question rendering, image zoom, quick/detailed/incorrect-option explanations, explanation visuals, metadata/difficulty/ID displays, practice navigation, saved questions, question notes, sharing and related practice in `library.js`, `practice.js` and `media.js`. Daily browser check does not establish every explanation tab. |
| Implemented but not independently tested end to end | QBank filtering and search, high-yield candidate filter, custom tests, fixed full/subject tests, timing, navigation, marking, resume, submission, results/review and analytics in `qbank.js` and `tests.js`. Config/packs validated and QBank/Test Series screens rendered. End-to-end scoring and answer concealment remain gates. |
| Implemented but not independently tested end to end | Clinical Pearl rotation from article data, article library, category search/filter, saved articles, linked practice, flashcards, notes, Mistake Vault, Smart Revision, weak-topic insights, progress, profile, history, preferences, theme switching, notification inbox, install UX, offline subject downloads in text/image modes. Several landing screens rendered. |
| Partially implemented | Report a Question uses a support workflow described in Help. No dedicated report status/triage flow established. Search is scoped to available catalog/content features. Responsive homepage overflows at 360 and 390 px. PWA warm home works, but native installation and subject-download recovery remain unverified. |
| Broken | Two generated subject-topic links target absent pages. Their paths are listed in section I. |
| Placeholder or missing | PYQ presents a collection surface without verified official past-paper content. Full public solved MCQ library is absent. Static topic examples link into the JavaScript practice shell. |
| Requires external service verification | Firebase Google/email sign-in, email reset, cloud sync, notifications from trusted services, deployed rules, Cloudflare headers/rewrites/404, actual browser install on target devices and hosted preview. |

## F. Architecture assessment

| Component and paths | Current behavior and weakness | Decision, dependencies and migration risk |
|---|---|---|
| Root routes, `tools/page-shell.html`, `tools/build-content.mjs`, `js/main.js`, `js/core/router.js` | Generated HTML with a shared app shell and client router. Utility URLs rely on JS. Static article/topic paths provide a readable entry point. | Keep static output, improve visible fallback and canonical route contract. Moderate risk to bookmarked paths and SEO. |
| `css/base.css`, theme, layout, component, quiz, responsive and premium sheets | Layered cascade with theme overrides and custom icons in `js/core/icons.js`. Homepage overflow observed. | Refactor tokens and primitives in place. Moderate risk to shared and generated page markup. |
| `data/subjects/`, registries, `data/catalog/`, `data/question-index.json`, `js/data/bank.js` | Subject ES modules, compact catalogs, numeric-to-legacy lookup and lazy loading. Large subjects remain heavy. | Preserve sources and IDs. Derive slimmer projections and lazy-load required chunks. High risk if registries, packs and catalogs diverge. |
| `js/features/qbank.js`, `practice.js`, `tests.js`, `data/config/exams.js`, pack manifests | Filtered practice and timed exam use shared question helpers and persisted state with distinct presentation modes. | Preserve existing scoring and stable pack order until confirmed. Isolate pure scoring/filtering and presentation contracts. High risk to attempts and examination feedback. |
| `js/features/library.js`, `article-view.js`, `home.js`, `data/articles/` | Generated and interactive articles, reading-time estimate, category navigation, static topic examples, Clinical Pearl. | Keep URLs and existing 200 articles. Test equivalent content before simplifying render paths. Review saved references and article-to-practice behavior. |
| `js/core/storage.js`, `js/services/auth.js`, `firestore.rules` | Scoped guest/user LocalStorage, Firebase client sign-in and cloud state merge. Storage/quota and merge conflicts can affect progress. | Preserve payload shapes and ownership. Add migration fixtures and staging sync coverage before changes. High risk to user data. |
| `sw.js`, `manifest.webmanifest`, `js/features/offline.js`, `js/services/install.js` | Versioned cache, network-first shell/data, bounded opportunistic images and subject packs. | Keep offline modes. Test updates, rollback, quota and retention before changing cache keys. |
| `tools/validate.mjs`, `tools/smoke.mjs`, workflow, `_headers`, `_redirects`, `404.html`, `robots.txt` and sitemaps | Validation writes a tracked report and scans Git metadata. Workflow checks build and smoke, then may push generated output. Hosting config in repository describes headers and legacy rewrite. | Separate pure checks from reports and explicitly scope deploy root. Review workflow permissions/approval before changing generated files. |

Static generation completed in 1.67 s locally. The release validator and all 22 render smoke cases passed in one disposable copy in 3.88 s. These timings exclude copying and do not measure deployment. Keep that workflow until read-only check/report separation is approved. The smoke suite uses mocked DOM and fetch and needs browser journeys for interactions, network and state.

## G. Premium UI/UX blueprint

Use a focused medical study identity with deep navy foundations, restrained teal/blue accents and meaningful subject accents. Initial candidate tokens: light surfaces #F6F8FC and #FFFFFF, text #17243A, accent #075E66, dark surfaces #101927 and #182437, light dark-mode text #EAF0F8. Verify all interactive and semantic contrast pairs. Use a system sans stack initially, 14/16/20/24/32 type steps, 1.55 body leading, spacing 4/8/12/16/24/32/48 px, 8/12/16 px radii and two low-elevation shadow levels. Provide primary, secondary, quiet and danger buttons, consistent focus rings and accessible success/error cues. Keep the existing icon vocabulary until a real gap warrants a dependency.

Use a visible homepage introduction, verified counts, primary actions for Daily Dose and practice, then the 19-subject directory and distinct routes for QBank, solved library, image practice, custom/fixed mocks, Clinical Pearl, articles and revision. Keep progress personal and optional. Mobile uses concise navigation and 44 px controls. Tablet adds two-column wayfinding. Desktop keeps question text around 65–75 characters per line with a secondary navigation rail. Validate 360, 390, 430, 768, 1024 and 1440 px.

Build shared components for cards, form fields, question headers/options, image/attribution, explanation sections, loading, errors, success and empty states. Use semantic fieldsets and buttons, preserve focus after navigation, and announce feedback once. Practice reveals explanations after selection. Exam mode suppresses answer hints and explanations until submission. Preserve dark-mode preferences and respect reduced motion. Keep exam assessments free of ad placements.

## H. Static solved MCQ library

Add `/solved-mcqs/`, `/solved-mcqs/{subject}/`, `/solved-mcqs/{subject}/{stable-topic-slug}/` and `/solved-mcqs/{subject}/{stable-topic-slug}/page/{n}/` for n ≥ 2. Use actual stable taxonomy identifiers behind a reviewed slug/alias map. Preserve existing subject, topic, article and interactive URLs. Offer real pagination anchors, self-canonical pages, breadcrumbs and a stable fragment `#q-{permanent-id}`. Determine page membership from an approved manifest so new questions and taxonomy changes do not silently reshuffle established links.

| Questions per topic page | Question pages | With 19 subject indexes and library index |
|---:|---:|---:|
| 20 | 2,016 | 2,036 |
| 25 | 1,635 | 1,655 |
| 30 | 1,389 | 1,409 |

These are upper-scope planning counts from all 256 populated topics before eligibility decisions. Recommend a 25-question pilot. Serve full HTML with the stem, options, answer, all explanation sections, mapped existing media and credits, metadata, ID and practice link. Escape text, sanitize any permitted HTML and reuse original URLs with explicit dimensions, lazy loading below the fold and meaningful captions. Do not embed the full bank as a client payload. Build deterministically from the existing subject modules and registries, with an eligibility ledger for editorial or rights holds. Validate exactly one solved page per eligible ID, zero ineligible IDs, valid practice targets, canonical and sitemap parity, previous/next links, accessible reading with JS disabled and correct image hashes.

At 25 per page, the estimated file count is about 12,751 before ancillary files and packaging exclusions. The existing validator uses 20,000 files and 25 MiB per file as repository checks. Current Cloudflare plan limits, upload behavior, build duration and effective output requirements could not be independently confirmed. Confirm the current official limits and measure an approved representative pilot before expanding publication. Keep a narrowly scoped static output option if repository internals inflate the deploy tree.

## I. Technical SEO findings

- **P1 · Public educational access.** With scripting disabled, `/qbank/` and `/question/?id=2846` were 42-character shells. `/subjects/anatomy/`, `/topics/anatomy/1/` and `/articles/` provided useful static text. Add separate readable solved pages instead of indexing practice endpoints. Moderate risk. Test with JS disabled, compare rendered and source content and inspect production crawl diagnostics after approval.
- **P1 · Two broken generated links.** All 490 sitemap URLs returned local HTTP 200. Both broken targets returned local HTTP 404. `/subjects/surgery/` links to `/topics/surgery/16/` and `/subjects/radiology/` to `/topics/radiology/12/`. `tools/build-content.mjs` emits topic pages only above its threshold but lists all topics. Low-to-moderate risk. Link these topics to valid fallback practice or a meaningful static topic page and intersect generated link targets with output during CI.
- **P2 · Homepage fallback parity.** `index.html` and the generator emit an `ms-crawler-only` region and two source H1s. Use visible progressive enhancement with a single clear heading and equivalent content. Moderate risk to initial render. Compare accessibility and source/render semantics.
- **P2 · Route discovery and social metadata.** All 490 sitemap entries had unique matching canonicals, unique titles/descriptions and no page-level noindex in the audited HTML. Four lack OG title/Twitter card. Ten had no incoming link from another sitemap-listed page in the static HTML scan, which excludes JS navigation and non-sitemap pages. Confirm importance before linking. Preserve `google00e8c6c6bd20a2d9.html` and validate account property ownership separately.
- **P2 · Error and legacy behavior.** Local `/404/` is a 200 document, while a missing path is a Python-server 404. Cloudflare status, legacy `/share/mcq/*` rewrite, slash normalization, redirect chains and true soft-404 behavior remain unverified. Preserve existing legacy IDs and approve specific redirect changes after live and preview checks.
- Keep one sitemap initially. When the solved library earns distinct reporting, consider a sitemap index with main, subjects/topics, articles and solved child maps. Include only 200, canonical, crawlable, eligible pages and trustworthy modification times. Local generation, local HTTP 200, crawl eligibility, live indexing and Search Console acceptance are separate states. Do not use manual submission as the discovery strategy.

## J. AdSense and article readiness

The reported Low-value content decision is user-supplied. The repository shows a publisher account meta tag and `ads.txt`, plus About, Contact, Privacy, Terms, Medical Disclaimer, Editorial Policy and Image Credits. That evidence cannot establish live ads.txt status, consent compliance, ad placement behavior or the reason Google made its decision. Prioritize visible high-value solved content, meaningful navigation, accurate authorship and sources, editorial and copyright/removal workflow, usable policy links and review of graphic medical images. Keep ads out of active tests and visually distinct from controls. Verify live policy, consent, account and placement status before seeking review. Approval is uncertain.

The 200 articles span nine categories: Clinical Tips, Triads & Signs, Critical Lab Values, Exam Strategy, High-Yield Tables and four MBBS year categories. Existing templates compute reading time and support related MCQs. The static listing and article generation work. All 200 source article records contain sections. Three sampled records (ER red flags, Addison disease and difficult airway) contained two or three sections each and had no dedicated author field. Only the ER sample exposed a review-status field. Review in-body citations and actual clinical authorship separately. Individual medical accuracy, originality, saved article persistence and reading accessibility still need manual review. Preserve article URLs and prioritize high-traffic or clinically sensitive material once it can be identified.

## K. Performance, PWA and accessibility

Chromium localhost lab measurements across the six viewport runs showed about 594 KB resource transfer and 37 resource entries per home run, DOMContentLoaded of 104–231 ms and usable heading in 208–436 ms. These are unthrottled local observations, excluding external Firebase traffic. No valid field LCP, CLS or INP baseline is established. Mobile overflow was 26 px at 360 and 11 px at 390, with no document overflow on the other sampled widths. Diagnose layout width at component level and test keyboard focus, name/role, live announcements, contrast and image alternatives. No accessibility conformance claim is made.

`js/main.js` is 14.6 KB uncompressed and imports a wider module graph. The Medicine subject module is 8.47 MB and the numeric index 1.46 MB. Keep catalog-first search, chunk/defer expensive modules after profiling and bound DOM work. Preserve binaries with dimensions, sensible layout, lazy loading and visible attributions. `sw.js` prefers network for routes and data and falls back to cached assets. A version bump purges obsolete namespaced caches, including subject downloads across versions. Verify stale-count refresh, old tabs, precache failure, image/text packs, storage quotas, cache eviction and reconnect without resetting LocalStorage. The current warm offline home test passed. Install prompts and device-level offline persistence still require manual coverage.

## L. Professional tools

| Decision | Tool, official source and license | Benefit and operating conditions |
|---|---|---|
| Use current | Python standard library, Python Software Foundation license. Playwright, microsoft/playwright (Apache-2.0). Chromium project (BSD-style and bundled licenses). GitHub Actions and existing validation scripts. | Hashing, DOM journeys, release checks. Pin tested browser/tool versions and isolate guest profiles. These tools cover the initial gate. |
| Add only after approval | axe-core, dequelabs/axe-core, MPL-2.0. Lighthouse, GoogleChrome/lighthouse, Apache-2.0. | Maintained upstream projects. Verify release compatibility before pinning. Use accessibility automation plus manual checking, and use lab performance budgets without treating them as field data. Existing browser checks provide a starting point. |
| Defer | Lighthouse CI and Lychee if repeated reports or large link graphs justify them. ESLint, Stylelint and Prettier after the baseline only if adopted with scoped diffs. Lucide only if the current icon system has demonstrated gaps. | Existing CSS, browser tools, Node syntax checks and custom sitemap scripts cover Phase 1. Do not introduce broad formatting churn, install scripts or new dependencies without review. |

## M. Skills and project documentation

Propose an owner-controlled private `AI-Business-Skills` repository with reusable skills in directories named for their purpose, each with `SKILL.md` frontmatter and instructions, optional `references/` and small `scripts/` where needed. This format is consistent with skills exposed in this session; current public documentation and installation paths were not independently confirmed. Prioritize MCQ Integrity Audit, Image Integrity Protection, Browser Regression Testing, Safe Release Management and Static MCQ Library Generation. Next add Medical Education UX, Premium Website Design, Technical SEO, Sitemap Validation, AdSense Readiness, Accessibility, PWA Performance, Application Security, Article Quality and Project Handover. Travel Content Audit is reusable for BUGOL. PrepNexa and GNM should share eligible QA/UX skills without sharing bank data. Blogger automation remains a separate workflow. Keep external plugins, generic skill instructions and package dependencies separate.

Inside MedSpore, propose a concise `AGENTS.md` with protection rules and links, `docs/` for project context, master requirements, audit, redesign/design tokens, MCQ architecture, SEO/AdSense plan, image protection, QA, task ledger, changelog and deployment guide, `tools/` for integrity checks, `tests/` for test fixtures and a versioned release evidence location outside deploy output. Keep personal data and secrets out of all of them. Publish this documentation internally only after approval.

## N. Security and data protection

- **P1 · Release writes.** `.github/workflows/regenerate-pages.yml` has write permission and a commit/push step on the main-triggered workflow. There is no evidence here about remote branch protection or actual workflow credentials. Move toward check-only pull-request validation and separate human-approved publication with least privilege. Confirm workflow permissions and required checks in a safe PR.
- **P1 · Assessment exposure boundary.** Pack data and browser-delivered question modules include answer material. UI concealment is appropriate for self-study. A high-stakes assessment would require a different data boundary and is out of V2 scope. Test that active exams never render solution text or answer cues.
- **P1 · Progress migration.** `storage.js` uses scoped LocalStorage and debounced persistence. `auth.js` syncs a private state document and has a size safeguard. Repository rules enforce per-user ownership and deny by default. Deployed rules, authorized domains and account/session isolation are unverified. Use two synthetic staging users, lost connectivity, sign-out/guest switch, concurrent sync, quota and old-state fixtures. Keep user records private.
- **P2 · Rendering and headers.** Review trust boundaries in HTML generation, article markup, URL normalization and external services before adding public content. Use safe encoding where possible, validate existing headers on preview and test any CSP change against Firebase auth and service workers. Restrict public deploy output to required site files. No exploit, production write or private-data access was performed.

## O. Roadmap and acceptance gates

| Phase | Objective, dependencies and likely paths | Risk, verification, acceptance and approval |
|---|---|---|
| 1 · Engineering foundation | Approve `medspore-v2-premium`. Add read-only integrity/route comparators, evidence guidance and scoped PR checks in `tools/`, `tests/`, `.github/workflows/`, `AGENTS.md` and `docs/`. Requires this baseline and owner approval. | Medium. Verify intentional synthetic regressions fail, existing release checks pass and no protected change slips in. Review CI permission changes separately. |
| 2 · Design system | CSS tokens, shared components, light/dark controls and responsive typing/layout. Depends on Phase 1. Paths `css/`, `js/components/`, page shell. | Medium. Six viewport gates, keyboard and theme coverage, zero home overflow. Approve visual direction. |
| 3 · Core redesign | Homepage, navigation, subjects, practice, QBank, mocks, revision/profile and article interface. Depends on Phase 2. Paths `js/features/`, shared components, templates. | High. Guest practice, save, exam submit/review, resume and prior state fixtures remain compatible. Approve staged UI review before wider rollout. |
| 4 · Solved library pilot | Approved eligible topic batch, deterministic HTML, pagination, image reuse and practice links. Paths `tools/`, templates, new `solved-mcqs/`. Depends on Phase 1 and shared tokens; verify host limits and editorial/rights eligibility. | High. Require JS-off content, ID coverage, answer/media parity, page-size budgets and approved eligibility before scaling. Keep existing URLs intact. |
| 5 · SEO and AdSense | Fix broken links, static parity, sitemaps and policy discoverability. Combine sitemap work with Phase 4 pilot to avoid duplicate generator work. | Medium/high. Verify canonical/status/route parity and review console/AdSense evidence with owner access. No indexing or approval promises. |
| 6 · PWA, accessibility and performance | Lazy data and DOM, responsive/accessibility fixes, cache and update handling. Paths `sw.js`, CSS, app modules, offline manifests. Begin keyboard/viewport gates during Phases 2–3. | High for cache/state. Require safe update/rollback, offline modes, quota/reconnect and device measurements. Approve migration changes. |
| 7 · Release QA | Integrate regression matrix, controlled synthetic staging, all data/image diffs and release evidence. | High. All required gates pass or explicit exceptions are recorded before promotion. |
| 8 · Safe preview | Approved separate branch/PR and Cloudflare preview, public-route and deployment checks. No workflow auto-promotion. | High. Approve any push or preview action requiring access. Explicit approval required before merge or production deployment. Preserve a rollback reference. |
| 9 · Editorial enhancement | Prioritized clinician and rights review of articles; citations, accessible educational structure and related practice links. | High editorial risk. Authorize corrections separately, preserve slugs and avoid unsupported credentials or fabricated citations. |

Use normal effort for routine inventories and increased review effort for scoring, security, storage migration and route changes. Deliver changed files through an approved PR or a small patch. Keep protected binaries out of patches.

## P. Verification matrix

| Evidence class | Result |
|---|---|
| Directly verified | Published rules, matching Git revision, clean status, tools, counts, SHA-256 image/record evidence and local startup. |
| Structurally validated | All bank IDs and manifests, image references and file headers, article outputs, sitemap routes and metadata. Build and 22 render smoke cases passed. |
| Browser tested | Six home viewports, representative route rendering, Daily Dose answer/explanation/reload, warm offline home and representative JS-disabled content. Read evidence by scenario in browser.json. The complete local request results are in http-status.json. A second SHA-256 pass matched all 8,023 image binaries to the baseline. |
| Earlier reports / user-supplied | Google Low-value content decision, sitemap fetching/quota issues and earlier stale count. No external account evidence reviewed. |
| Inferred / proposed | Pagination deployment headroom, risks in content/identity migration, cache staleness and role of visible static content. Pilot and dedicated validation remain necessary. |
| External / untested | Production HTTP/routing, hosted preview access, live Firebase and rules, official examination formats, current Cloudflare plan limits, Search Console, AdSense, field CWV, device install, comprehensive accessibility, complete exam flow and independent clinician/rights review. |

## Q. Recommendation and phase boundary

Approve **Phase 1’s read-only integrity gate** as the first implementation task. Use this commit’s image, MCQ and route baselines, check the repository on a dedicated development branch and make regressions fail in check-only CI. Keep the existing validator active until the replacement proves equivalent coverage. Bring the gate and changed-files diff for review before UI or generator work.

Repository files, question data, image files, GitHub branches and production settings were not modified. No paid services or credits were used. The repository working tree remains clean. Audit artifacts were written outside the checkout. Implementation is paused pending user approval.
