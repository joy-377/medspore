# MedSpore Final Expansion RC1 — Feature and Audit Baseline

Date: 2026-12-06. No live deployment. Source: recovered MedSpore-FINAL-Tablet-First-Redesign-200-Articles-1380-MCQs.zip; 32,414 baseline + 5,575 newly audited questions. More recent integrated source archives were not readable through the available file-access mechanism. Preserve any production-only settings and verify exact visual continuity on a preview branch.

## Data
- 37,989 unique numeric permanent IDs and stable legacy UI IDs; 30,653 text, 7,336 image MCQs. 655 explanation assets linked 2,191 times. 200 existing articles preserved. Source image hashes reconciled, all runtime image paths present. Some served images are optimized derivatives; source and served SHA-256 recorded. No hotlinked question images.
- 18,197 supplied taxonomy mappings applied without conflict; 1,489 active subtopic groups all have at least 10 questions. 266 questions belonging to small residual microtopics remain reachable at topic/subject level; original labels/IDs retained. No synthetic questions added to fill gaps. Some small related groups consolidated under mixed review. Seven nonstandard legacy difficulty labels normalized to Moderate.
- All approved records kept; no rejected-bank records added. No claim of independent clinician or image-rights re-review.

## Test series
- NEET PG full: 10 x 180, 210 min, five 36-question sections, +4/-1. INI-CET full: 10 x 200, 180 min, four 50-question sections, +1/-1/3. Both use SBA. Half/mini: 10 per exam per variant. Subject mini mocks: 10 per subject per exam (20 questions each). Total 440 fixed packs and 14,250 distinct question slots, no exact question ID or normalized exact stem repeated across packs. Difficulty progression, subject distribution, visual interleaving and counts in mock-test-validation.json. Subject weights and high-yield priority are editorial heuristics.
- Fixed question/option order; timed sections; instructions, pause behavior for custom, continuous clock for fixed mocks, session resume, review flags, submission scoring, analytics. No metadata or answer reveal in exam until submit; daily hides until answer; subject/topic/subtopic metadata visible.
- 365 fixed daily sets, 10 questions each, 3,650 distinct IDs, 2–3 images. IST date; after first year, cycles. Daily pearl deterministic article rotation from existing articles, not 365 independently newly curated articles.

## Learning, interface and infrastructure
- Multi-subject/topic/subtopic QBank, level, text/image, high-yield candidate, unattempted/saved/mistake filters, all-matching count, randomized bounded-image-gap selection. Subject/topic/subtopic practice, same-session resume. Existing saved library and mistake vault, due revision, topic accuracy, related practice, mailto question-report, review result analysis, image zoom, credit, linked explanations after answer. Offline selected subject text or text + images, subject to browser cache quota. Theme and existing navigation source retained; versioned service worker and per-subject data loading; real mobile appearance not yet tested.
- 490 indexable URLs: 19 subjects, 200 articles, meaningful topic guides and exam/visual/daily/trust pages. Existing canonical domain, robots, sitemap, Google verification, ads.txt, publisher meta; no automatic ad placement. Cloudflare static count below 20,000; files under 25 MiB. Dynamic legacy share URLs instead of per-question static pages (individual OG previews no longer guaranteed).
- No live Firebase/AdSense/GSC testing; no approval or index guarantee. Local Chromium navigation blocked by admin, not a passed interactive test. Static schema, count, asset links and all 22 render smoke checks passed. Preview acceptance required.

## Later audit
Read release-audit/feature-register.json and other JSON reports. Retain this ZIP as a release baseline, and store later changes in a separate version. Do not delete original authoritative approved/audit archives or the existing repository backup.
