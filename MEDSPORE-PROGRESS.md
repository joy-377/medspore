# MedSpore V2.5 progress

Base `542d21031979cfae04883c851e7b43b3483a2179` on `medspore-v2-premium`. The checkout started clean. The owner brief is the 58,105-byte task attachment `Pasted text.txt`.

## Completed in the development candidate

| Brief sections | Implementation and verification |
|---|---|
| 01–08 | Kept the existing brand artwork, platform and content. Applied shared colour roles, responsive width and a branded page shell that preserves public content before and during hydration. The no-module browser test verifies the first screen remains useful. |
| 09–19 | Custom navigation label, tablet/desktop top navigation, phone bottom navigation, meaningful in-app Back and internal scroll restoration. Implemented date-based headlines, completion-aware Daily Dose action, rectangular metrics, activity goal, Daily Learning, Study Toolkit and article rotation. Subject cards keep their original visual identity. Upper and lower install controls respect supported standalone detection. |
| 20–27 | Shared question stem, compact metadata, exam concealment, accessible answer feedback, explanatory sections, reduced palette, and expanded or compact Custom configuration. Image-only routes and protected content continue to use real data. |
| 28–32 | Exam Centre opens with mock sections collapsed. The first ten fixed packs remain selectable per group. Subject practice derives its timer from the configured exam format, with 24 minutes for 20 NEET PG practice questions and 18 minutes for 20 INI-CET practice questions. Insights use real activity, clear attempt counts, a highlighted current day and separate completion and accuracy. |
| 33–41 | Profile avatar editing, learning preferences and navigation, themed preferences and trust pages, shared footer, offline brand, explicit device permission and optional in-app study reminders. Original clinical safety controls and the correction pathway remain. |
| 43–46 | Verified canonical metadata, 490 sitemap URLs, protected paths and local anonymous crawl responses. Public learning pages are readable without JavaScript. The protected solved eligibility ledger contains 0 accepted questions and produces 0 pages. |
| 49–56 | 25 Chromium regression cases, 9 Node unit cases, 22 render checks, 9 route parser tests, 144 responsive observations and a reproducible 509-file static build. The browser run covered theme, persistence, question timing and marking, fixed mocks, sharing, offline cache and worker updates. |
| 55, 57 | Maintenance and rollback are documented. Checkpoints were saved before later implementation and verification phases. |

## Pending and known limitations

- **09–10, 18, 50–52** Physical phone and tablet testing remains. Browser Back follows normal route navigation, including when a dialog is open. Escape or the Close control dismisses a dialog and restores focus. The optional install suggestion after a learning interaction was left out. Verify native installation, device share and screen-reader behavior on owner devices.
- **26–27, 32–35** Custom cards show subject inventory by question type. The final matching total, including advanced filters, drives generation. The compact subject list prioritizes selected and expanded subjects. Offline storage is managed through browser controls. A signed-in device and a secure scheduled sender are required to verify background reminders. The built-in in-app reminder is evaluated during visits or foreground returns and is capped to one per day.
- **29** Practice timing uses the checked-in NEET PG and INI-CET configurations. Current external official bulletins and FMGE were not independently verified for this execution. Verified PYQs are still being curated.
- **42** All current features remain open. Future architecture is documented. Membership enforcement requires secure server-side integration and separate approval.
- **44–48** No item-level medical, rights or privacy approval was recovered or inferred. Existing 296 structural MCQ holds and 23 priority article reviews remain. Hosted crawl, Google Search Console, consent review and AdSense require owner verification. The environment uses restricted egress for official Google, examination and Cloudflare documentation. Production changes and submissions require explicit authorization.
- **58–60** The existing draft PR and Cloudflare status are verified against the exact remote commit in the external development review package when available. Preview acceptance is an owner decision.

## Modified files

- `css/premium.css`, `js/components/layout.js`, `js/core/{router,icons}.js`, `js/main.js` and the generated public and trust HTML.
- `js/features/{home,practice,qbank,tests,profile}.js`, `js/data/articles.js`, `data/config/exams.js`, `js/services/{install,notifications}.js`, `offline.html` and `sw.js`.
- `tools/{build-content.mjs,build-legal.mjs,theme-init.js,page-shell.html,legal-shell.html}`, `tests/browser_regression.py`, `docs/TASK-LEDGER.md`, `docs/V2.5-MAINTENANCE.md` and this file.

## Test results and exact continuation

- Integrity passed for 37,989 MCQ fingerprints and IDs, 8,023 images, mappings, attribution, 19 subjects and 1,890 protected paths. Exam configuration changed independently of fixed memberships. No bank, media, article records, user state schema or production settings were edited.
- HTTP and crawl validation passed locally for 490 exact sitemap HTML URLs and XML. Zero broken links among sitemap pages. The sitemap inventory did not change.
- Browser evidence uses local Chromium. The throttled mobile median was 3.985 seconds for initial Anatomy Custom availability and 5.331 seconds for interactive Home. Static Home paints independently. These are lab measurements.
- Resume on `medspore-v2-premium` from its latest V2.5 commit or the saved patch in `/workspace/shared/downloads/medspore-v2.5-review`. Run `git status -sb` and compare the exact SHA with draft PR #7. Review the external package before rerunning any checks. If rebuilding, follow [the maintenance guide](docs/V2.5-MAINTENANCE.md). Use the existing owner release checklist for the preview and external service gates.

# MedSpore V2.6 checkpoint

- Started from clean `63808bd3ded5e1fb0e75d7f21c1d4c65e6e0c2ab` on `medspore-v2-premium`. Read the complete 31,543-byte V2.6 owner brief and the supplied concept.
- Baseline passed for 37,989 question fingerprints, 8,023 protected images, 19 subjects, 1,890 protected paths and 490 sitemap URLs. The protected ledger has 0 accepted solved items. Reuse V2.5 evidence for editorial and account gates.
- The V2.5 HTML renders a simplified subject list and different headline before the dynamic homepage replaces it. Reuse the same hero and subject components in the static and interactive entry.
- Next implement the shared homepage, navigation, settings and Back, then practice and dashboard changes, run the responsive and integrity tests, and verify the existing draft PR workflow and Cloudflare preview. Keep production untouched.

## V2.6 implementation checkpoint

- Homepage and navigation now use the reference's full-width medical study composition, navy header, stable headline, four compact metrics and four differentiated learning actions. Original ECG logo and 19 subject artworks remain. Two optimized decorative WebPs are registered outside the protected image manifest. The static homepage shares the hero and subject components, and the interactive shell renders before recommendations finish loading.
- Search uses the existing subject/topic and article indexes and direct permanent question IDs. Profile and session controls open preferences without changing the active exam deadline. Dialogs own a temporary history entry.
- Custom and Mock Tests gained nested taxonomy cards, configuration styling, subject artwork and responsive test grids. Profile and Insights reuse real compact metrics. The seven-day chart labels comparisons against the current goal. Guest sign-in reminders require three distinct activity dates, and guest-to-account copying requires confirmation. The disabled future membership configuration is at `data/config/membership.js`.
- Modified `index.html`, `css/premium.css`, `js/{components,core,features,services}/` and `js/main.js`, the decorative art manifest, service worker, generator, integrity gate, browser regressions and configuration. Root checkout contains all phase changes.
- Resume with targeted log in `/workspace/shared/downloads/medspore-v2.6-review`; fix failures, run the complete suite and build check, capture owner evidence, and verify PR #7 / Cloudflare for the pushed SHA.

## V2.6 validation and continuation

- The exact static build reproduces 509 generated files. Integrity passed for 37,989 question fingerprints and IDs, 8,023 protected image hashes, mappings and attribution. The same 490 canonical HTML destinations and the XML returned anonymous HTTP 200 on loopback. No existing articles, pack data, sitemap, account rules, publisher configuration or editorial holds changed.
- Chromium evidence covers 12 widths from 320 to 1920 px, nine routes and both themes. The matrix has 216 observations and zero horizontal overflow. A dialog history race on exam submission was fixed and the submit, Back and mobile drawer focus tests passed afterward.
- The throttled Chromium lab median was 4.08 s for interactive Home, with 1.70 s first contentful paint, and 4.03 s for Anatomy Custom. The generated photo was the Home LCP in the lab at a median 3.81 s. These are local lab measurements, not field data.
- Browser Back closes the temporary dialog entry. Forward does not reopen a closed dialog. Historical day-specific targets are unavailable. Signed-in sync, native install and push on physical devices, assistive technology, Cloudflare live HTTP, and the Google account checks remain manual release gates. The publisher guidance request received a proxy CONNECT 403.
- Read [the V2.6 review guide](docs/V2.6-REVIEW.md). Preserve the existing draft PR and review the ZIP in `/workspace/shared/downloads`. Resolve the exact branch commit with `git rev-parse HEAD` and compare that SHA with the GitHub and Cloudflare receipt in the package. Rerun only the failed or changed surface. Do not deploy or merge without owner approval.
- All 28 Chromium regressions passed in the final local run, including the existing GitHub viewport profile, preview-style no-JavaScript content, service worker cache upgrade, session settings, saved learning and exam submission.
- The first hosted V2.6 check reported 9 px and 14 px of overflow at 768 and 1024 px. Local DejaVu Sans reproduction located the rightmost profile control beyond its header. Tightened header spacing around both navigation transitions, kept the zero-overflow assertion, added explicit 740, 768, 980 and 1024 px fallback-font coverage, and verified the worker revision preserves study data. Match the preview and hosted checks to the latest branch commit.
