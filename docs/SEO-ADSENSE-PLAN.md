# SEO and AdSense plan

The Phase 0 local crawl verified 490 unique canonical sitemap URLs. Two topic links are known broken. The interactive QBank and shared question pages rely on browser JavaScript. Search Console, AdSense, Cloudflare behavior and live indexing remain externally unverified.

1. Protect the existing route and canonical baselines. Correct broken links only within an approved task, then verify redirects and destinations on a preview.
2. Deliver publicly useful, readable educational content in the approved static library pilot. Require editorial and rights review, self-canonical URLs and valid sitemap entries.
3. Review authorship, source quality, image permissions, consent, policies and real-user navigation before an AdSense submission. Keep active examinations free of disruptive placements.
4. Use Search Console evidence to separate crawling, indexing and publisher account status. Make no guarantee of indexing or AdSense approval.

See the [Phase 0 audit](BASELINE-AUDIT.md) for specific risks, routes and external verification gaps.

## V2.4 local verification and launch gates

The local route gate checks strict UTF-8 XML, Sitemap Protocol namespaces, distinct absolute HTTPS locations, canonical HTML paths, indexing directives and robots allowances. Its HTTP option makes anonymous exact-path GET requests and checks status, content type, canonical and indexability. The browser suite tests that a controlled service worker leaves XML network-only. The standard build retains the existing 490-URL `sitemap.xml`, including all original trailing slash conventions. The optional split build emits the same inventory through `/sitemaps/main.xml`, `/sitemaps/articles.xml`, `/sitemaps/topics.xml` and `/sitemaps/subjects.xml`. Eligible worked-question content can add `/sitemaps/solved.xml` to that index after approval.

| Gate | Current status |
|---|---|
| Public navigation, educational content and publisher contact | Local HTML and JavaScript-disabled representative pages verified. Existing About, Contact, Privacy, Terms, Medical Disclaimer, Editorial and Correction, and Image Credits routes preserved. Two source links now route to filtered QBank practice. |
| Substantive medical and editorial value | All 200 article records structurally audited. Review the source and clinical-risk queues. Live indexing and medical accuracy require separate evidence. No new worked MCQ was approved for publication. |
| Google Search Console | Production XML and Google's current documentation are inaccessible from this executor. Verify the live Cloudflare edge and authorized account before drawing conclusions about the earlier submission. |
| AdSense and privacy | Review placement, tracking, consent, applicable policy and disclosures with the owner. The existing advertising files are unchanged. Keep exams and active practice free of disruptive advertising. Apply only with owner authorization after the live, content, policy and privacy gates are met. |

### Search Console submission sequence

1. Verify anonymous HTTP 200 with an XML sitemap response at [the production sitemap](https://medspore.pages.dev/sitemap.xml). Check the exact declaration in [production robots.txt](https://medspore.pages.dev/robots.txt). Inspect Cloudflare cache, access controls, redirect and fallback responses if GET receives HTML, a challenge, auth, a redirect, or an error.
2. Confirm ownership of the HTTPS URL-prefix property `https://medspore.pages.dev/`. In Sitemaps submit `https://medspore.pages.dev/sitemap.xml`. Use the same master in split mode and confirm all listed child files respond correctly. Check last-read and discovered URL counts after Google processes the submission.
3. Run URL Inspection on one subject, topic, article and a reviewed solved page when available. Compare the live test, user-declared canonical, Google-selected canonical and indexing status. If fetching fails, capture the exact failure and compare it with anonymous HTTP and Cloudflare edge evidence before resubmitting.
4. Verify original content usefulness, editorial corrections, image display and attribution, applicable consent, data retention and account disclosure. Review publisher eligibility and the current Google policies in an authorized session. A local pass leaves Google approval, indexing, ranking and actual traffic unverified.

First-party references for the release review. [Search Central sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Google Publisher Policies](https://support.google.com/adsense/answer/10502938) · [AdSense eligibility](https://support.google.com/adsense/answer/9724) · [Consent requirements](https://support.google.com/adsense/answer/13554116) · [Cloudflare Pages limits](https://github.com/cloudflare/cloudflare-docs/blob/production/src/content/docs/pages/platform/limits.mdx)
