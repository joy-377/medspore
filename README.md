# MedSpore — Final Website Release Candidate 1 (2026-12-06)

Complete static replacement package based on the recovered **Tablet-First Redesign / 200 Articles** source. Contains 37,989 approved-bank records (30,653 text + 7,336 image), 655 explanation illustrations, 19 subjects, 200 existing articles, 440 fixed test packs and 365 daily sets. See RELEASE-NOTES.md and release-audit/ before deployment.

## Install / deploy
1. Back up the current GitHub repository and create a preview branch. Extract this ZIP into a separate folder. Copy the extracted **contents** to the repository root. Preserve `.git` and any live-only verification, Firebase or other configuration files not in this package. Do not blindly delete the current repository.
2. Use GitHub Desktop or git push (not browser bulk upload; this package contains thousands of files and large assets). Cloudflare Pages: keep existing project/domain, static root output, Node 20+; `npm run build` is optional because the generated pages are included. Run `npm test` locally.
3. Test the preview on a real Android/desktop browser, including test submit/reload, dark/light, daily answers, local images, PWA and existing sign-in. Only then promote the branch. The local Chromium environment could not navigate due to an administrator restriction, so real browser interaction QA is **not passed**.
4. The existing `ads.txt`, Google verification HTML and publisher meta from the recovered source are preserved. Compare them with production before replacing anything. No new ad placement or Auto Ads script is installed. AdSense approval, crawl/index status and consent configuration must be checked in the actual accounts.
5. Firebase client settings are inherited from the recovered source; live sign-in, Firestore rules and cross-device sync require verification in the existing Firebase project. Do not replace project credentials or publish rules blindly. No live deployment or account changes were made here.
6. Submit the sitemap through the existing Search Console after a successful preview/deployment. Existing subject/article route structure is kept from the recovered source. Old shared MCQ URLs are dynamically routed on Cloudflare Pages via `_redirects`; individual social preview pages are no longer generated.

## Main files for later audit
- `data/subjects/`: bank records, numeric permanent `questionId`, stable legacy UI `id`, topic groups and registry.
- `data/catalog/`: lightweight QBank filtering index; `data/question-index.json`: numeric-ID routing.
- `data/fixed-mocks.json`, `data/mock-packs/`, `data/config/exams.js`: fixed exam definitions and question order.
- `data/daily-sets.json`, `data/daily-packs/`: IST daily selection.
- `assets/images/`, `assets/explanation-visuals/`, `data/image-credits.json`: local images, diagrams and credits.
- `js/features/practice.js`, `tests.js`, `qbank.js`, `library.js`, `media.js`, `profile.js`, `offline.js`: learning features.
- `js/core/storage.js`, `js/data/bank.js`, `sw.js`: persistence, lazy loading, versioned cache.
- `tools/build-content.mjs`: 490 SEO pages, sitemap. `tools/validate.mjs`: release-specific validation. If bank counts change, update validation expectations and regenerate catalog, mock and daily packs rather than editing only the bank.
- `release-audit/`: build metrics, source and served image hashes, taxonomy mappings, mock distributions, media-path check, validation results, feature register. No rejected question data is published.

## Important limitations
This is an integrated release candidate, not a guarantee of live deployment compatibility. The more recent integrated review ZIPs were listed but their raw file access was denied; recovered Tablet-First source is the newest feature-complete version accessible for this build. Live-only design changes may not be included. Previous local state is preserved, but IDs not found in the new bank cannot be automatically mapped. Medical questions were previously AI-editorially audited; this integration did not repeat an independent medical, visual or licensing review. Original image hashes were checked against the supplied registries. High-yield ranking and subject weights are editorial heuristics, not official exam quotas or confirmed past papers. INI-CET is single-best-answer practice only. Offline caches are device-storage dependent and not browser-tested. Large all-bank tests may exceed browser local storage on some devices; use subject/topic-sized sessions. All features require live preview testing before production release.
