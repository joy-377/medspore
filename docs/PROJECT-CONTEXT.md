# Project context

MedSpore is a static medical education site for MBBS, NEET PG and INI-CET learners. It uses generated HTML, browser ES modules and Cloudflare Pages. The audited repository is `joy-377/medspore`, commit `93fdc57ef4b07df16bcf915a0c293d29993801b7`. The Phase 1 branch is `medspore-v2-premium`.

| Area | Entry points |
|---|---|
| Generated pages and navigation | `tools/build-content.mjs`, `tools/page-shell.html`, `js/main.js`, `js/core/router.js` |
| Question bank and routes by ID | `data/subjects/`, `data/question-index.json`, `data/catalog/`, `js/data/bank.js` |
| Practice, exams and progress | `js/features/practice.js`, `qbank.js`, `tests.js`, `js/core/storage.js` |
| Auth and offline | `js/services/auth.js`, `firestore.rules`, `sw.js`, `manifest.webmanifest` |
| Hosting | `_redirects`, `_headers`, `robots.txt`, `sitemap.xml` |

The baseline contains 37,989 MCQs across 19 subjects, 8,023 images including 655 explanation visuals, 200 articles and 490 sitemap URLs. [Phase 0 evidence and architecture](BASELINE-AUDIT.md) explains what was verified and which live services still require review.

Serve locally from the repository with `python3 -m http.server --bind 127.0.0.1 3000`. Use an ephemeral browser profile for guest tests. CI targets Node 22 and Python 3.12. The site has no npm dependencies.
