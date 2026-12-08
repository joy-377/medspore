# MedSpore V2.4 release and maintenance guide

Use the current `medspore-v2-premium` checkout and the protection rules in [AGENTS.md](../AGENTS.md). This checkpoint uses `d7bfef6b168b` as its patch base. The branch remains local pending review.

## Maintain the study experience

| Surface | Entry points and invariants |
|---|---|
| Homepage and subject cards | `js/features/home.js` renders the dashboard from existing study state and registry counts. Theme variables and the 19 subject palettes live in `css/premium.css`. Decorative SVGs belong in `assets/ui-art/`. Keep the light pastel surfaces and test label contrast at 4.5:1 or higher in both themes. |
| Daily Dose and articles | `js/features/practice.js` uses the existing daily pack loader and IST date helpers. `js/data/articles.js` shares the existing article roster and date-based Clinical Tips selection with Home. The reader in `js/features/article-view.js` renders in both the browser and the static generator. Change article data only after editorial review and preserve the existing slug and ID. |
| QBank, mocks and analytics | Filters and counts are in `js/features/qbank.js`. `js/features/tests.js` loads existing packs and delegates time and scoring rules to `js/core/exam-rules.js`. `js/core/storage.js` owns the saved state. Preserve keys and account boundaries when adding fields. Unique solved questions differ from total attempts. Daily Dose and missing durations are excluded from average time. |
| Media and sharing | `js/features/media.js` controls optical zoom, narration labels and credit display. Question images load eagerly and explanation images load lazily. Text question share cards are generated in the browser by `js/services/sharing.js`. Keep medical image redistribution on hold until its rights and privacy are reviewed. |
| Offline and PWA | `sw.js` owns app cache versions and `js/features/offline.js` downloads subject material. Network-first navigation, code and data reuse previous trusted caches offline. Keep compatibility with downloaded subject caches and never repair an upgrade by clearing progress. XML and robots requests bypass the worker. |

Keep the app dependency-free. Use existing shared CSS tokens, test with real records only in disposable local guest sessions, and cover changed browsers and routes with [the QA checklist](QA-CHECKLIST.md). Record impact on IDs, attribution, sync and stored progress before changing protected content.

## Editorial workflow

1. Run `python3 -B tools/audit-articles.py --json` for per-article triage. Inspect high-consequence guidance and unsupported references with an authorized reviewer. Keep suggested corrections in a separate review record with exact URLs and source evidence. Update public copy only after that review.
2. Run `node tools/solved-review-queue.mjs --records` to produce the local solved-question review queue. It contains IDs, hashes, topics, media flags and triage status. Keep review exports outside the web root. Known baseline defects, incomplete rationales and repeated rationale text are held for review.
3. Ask the owner to record independent medical review, redistribution rights for every visible figure and privacy approval against each permanent ID and exact `questionSha256`. Match each figure with its approved local path and original attribution. In `tools/solved-eligibility.json`, use opaque non-sensitive evidence references in `evidence.medical`, `evidence.rights` and `evidence.privacy` alongside `questionId`, `questionSha256`, `reviewedOn` and `approvedMedia`. Keep source review records private.
4. Build into a clean temporary directory. Inspect the proposed grouped topic pages, pagination, clinical wording, options, explanations, credit, canonical, sitemap inventory and HTTP responses. Remove any withdrawn generated page from the release candidate deliberately and review its URL handling. The default integrity gate detects stale solved and split sitemap output. Existing interactive practice remains available.

## Release and rollback after explicit approval

1. Save the review patch, the protected inventory results, the previous production deployment ID and the reviewed commit ID. Reproduce with `git apply --check` on the exact base and apply the patch in the approved development checkout. Keep `main` protected.
2. Run `node tools/check-integrity.mjs`, `npm test`, the Python route and article checks, and the real Chromium suite. Build into a fresh directory and run `python3 -B tools/check_build.py <directory>`. Compare the deployed assets and routes with the reviewed output. The build directory contains generated content only and depends on the checkout's existing runtime files and assets.
3. With separate authorization, push the development branch and wait for its draft pull request integrity result. Use the authorized Cloudflare preview and test HTML, legacy redirects, sitemap type, service-worker update and account isolation. Review headers, consent and any editorial scope changes before requesting merge or production release approval.
4. After an authorized release, verify anonymous production fetches, a fresh guest session, an existing session and a warm cache. Follow [the Search Console and AdSense plan](SEO-ADSENSE-PLAN.md). Record the first-party run and deployment IDs, results and unresolved gates.
5. If rollback is authorized, restore the recorded prior successful Cloudflare Pages deployment and verify anonymous route and sitemap responses again. Revert the reviewed source change through the normal branch and pull request workflow. If a service-worker rollback requires a cache version change, use a fresh version and preserve the previously supported subject caches and user state. A local-only rollback can check `git apply --reverse --check medspore-v2.4.patch` against the exact checkpoint before reversing. Save subsequent user work before applying a reverse patch.
