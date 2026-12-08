# QA checklist

Run from the checkout with Node 22 or a compatible installed Node and Python 3.12.

```sh
node tools/check-integrity.mjs
python3 -B tools/check_routes.py
python3 -B -m unittest discover -s tests -p test_route_gate.py
npm test
```

To test the generator without rewriting repository pages, run `npm run build -- --output-dir /path/to/empty/temp-directory` and compare the generated sitemap with the checked-in sitemap. The default build command still regenerates the checkout. Validation now emits JSON to stdout and excludes Git metadata and dependency caches. Use `node tools/validate.mjs --report /path/to/report.json` only when a saved report is needed.

Run real-browser checks with existing Python Playwright and a compatible Chromium using `MEDSPORE_CHROMIUM=/path/to/chromium python3 -B tests/browser_regression.py`. Omit the override if Playwright-managed Chromium is installed. The suite launches its own loopback server and uses disposable guest contexts. It checks navigation and layout, Daily Dose and saved-question persistence, QBank submission and results, JS-disabled article/topic reading and warm offline home. The pull-request gate uses read-only GitHub permissions and a temporary build output. GitHub-hosted Playwright Chromium selects the `github-ubuntu-playwright` viewport profile. Local Chromium retains the original limits. The hosted [measurement run](https://github.com/joy-377/medspore/actions/runs/47876229044) observed 37 px, 22 px and 2 px of overflow at 360 px, 390 px and 430 px on unchanged site files. Both profiles fail on increases over their own measured widths.

Review the Git diff and confirm that baseline updates have explicit approval. Keep Firebase ownership/sync, live Cloudflare redirects, accessibility, native PWA install, deployment and medical/rights checks as separate verification tasks. See [the task ledger](TASK-LEDGER.md) for known defects and the milestones that own them.

For future reusable AI Skills, keep instructions separate from the runners. The proposed skills for image protection, MCQ integrity, browser regression, static library and safe releases should call the commands above and cite their observed results. Use short `SKILL.md` metadata/instructions and reference documents without copying site data or protected media into a skill package.

## V2.4 review

The read-only test command also exercises the gated solved-library generator using synthetic fixtures. Review real browser evidence across 360, 390, 430, 768, 1024 and 1440 px in both themes. The new zero-overflow homepage assertion supplements the original baseline profile checks. For any static library expansion, compare all previous sitemap entries, ensure each new URL has approved question content and a self-canonical, and run with JavaScript disabled. Record the difference between synthetic generator coverage and actual approved public content.

For release candidates, compare every generated file with `python3 -B tools/check_build.py <directory>`. The optional `--split-sitemap` build belongs in a separate clean directory. Verify its leaf URL inventory against the default build. Run `python3 -B tools/check_routes.py --http-base http://127.0.0.1:3000` with the site served locally to validate exact anonymous GET, XML and page canonicals. Use the production option only when that environment is reachable and is the intended verification target.

V2.4 browser checkpoints cover a fixed mock crossing a section deadline, a fully completed Daily Dose with no double count after review, a worker update that preserves warm offline progress, manifest sanity, subject card contrast, and text-question share-copy and PNG download. Keep real account and device checks separate from disposable Chromium contexts. Run `python3 -B tools/audit-articles.py` for markup and route triage. Clinical review remains a separate evidence requirement.
