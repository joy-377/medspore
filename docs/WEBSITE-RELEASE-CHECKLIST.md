# MedSpore website release checklist

## Development candidate

- [x] Preserve the approved V2.4 branding, subject guides, editorial safeguards, question bank, media, attribution, stable IDs and progress.
- [x] Validate whole-subject QBank counts and actual test generation independently. The initial view uses registry totals when the selections are entire subjects and the remaining filters allow an exact total. Individual catalogue records still determine the generated test.
- [x] Verify direct and hydrated titles, canonicals, indexing directives, trust navigation, and the 490-entry sitemap locally.
- [x] Keep the existing static solved generator and approval safeguards available for a future decision.

## Owner review before production

- [ ] Open the exact Cloudflare development preview on a phone and desktop. Check Home, subject navigation, QBank selection and test completion, progress, and keyboard focus. Review the candidate under ordinary mobile and Wi-Fi conditions.
- [ ] Verify the preview's noindex response header and production canonicals. On the authorized live setup, check anonymous XML, robots, missing routes, preserved URLs, and protected legacy redirects. The exact production sitemap is https://medspore.pages.dev/sitemap.xml.
- [ ] Confirm optional Firebase sign-in, progress sync, PWA installation, and device sharing where needed using disposable test accounts.
- [ ] Record the previous healthy production deployment and rollback reference. Approve the exact candidate before an authorized production rollout. Repeat HTTP and functionality smoke checks after release.

## Separate editorial and external account work

- Static solved expansion and historical evidence recovery are deferred. Preserve the existing eligibility safeguards and published article holds.
- Check Search Console sitemap status, selected canonicals, coverage, and ownership in the authorized account. Obtain separate authorization before submission.
- Review AdSense ownership, live ads.txt, consent and applicable policies before any application. The development candidate adds no advertising scripts. Review the prior Low-value content decision after the live evidence is available.
