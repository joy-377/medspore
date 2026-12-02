# MedSpore — user-approved 1,619 image MCQ integration

This is the complete website archive with the exact user-approved preliminary shortlist, NOT a medically certified or publication-rights-cleared build. Review on a preview deployment before public release.

| Subject | Text MCQ | Image MCQ | Total |
|---|---:|---:|---:|
| Anatomy | 1846 | 163 | 2009 |
| Physiology | 1524 | 0 | 1524 |
| Biochemistry | 1386 | 0 | 1386 |
| Pathology | 1500 | 140 | 1640 |
| Pharmacology | 1431 | 0 | 1431 |
| Microbiology | 1200 | 286 | 1486 |
| Forensic Medicine | 1500 | 0 | 1500 |
| Community Medicine | 1549 | 0 | 1549 |
| ENT | 656 | 0 | 656 |
| Ophthalmology | 1248 | 383 | 1631 |
| Medicine | 3250 | 0 | 3250 |
| Surgery | 2650 | 0 | 2650 |
| Obstetrics & Gynecology | 2150 | 0 | 2150 |
| Pediatrics | 1486 | 13 | 1499 |
| Orthopedics | 1248 | 209 | 1457 |
| Psychiatry | 10 | 0 | 10 |
| Dermatology | 986 | 171 | 1157 |
| Radiology | 824 | 254 | 1078 |
| Anesthesia | 10 | 0 | 10 |
| **Total** | **26,454** | **1,619** | **28,073** |

## Selection and integrity
- 502 exclusions exactly follow the approved CSV; 1,619 retained, of which 40 existing pathology records and 1,579 added records. All original 26,494 records preserved byte-for-byte within the original arrays.
- A maximum of three questions per canonical image key across the selected bank. Source IDs retained alongside stable website IDs.
- Updated subject counts/topics/chapters, existing MCQ card rendering, compact credit, image zoom and cache version. Existing static share pages preserved; static share pages generated for all selected image questions. Build intentionally avoids generating tens of thousands of unrelated text share pages.
- 200 articles and 229 sitemap routes preserved in generated content.

## Verification and limitations
- Build passed. All 22 smoke renders passed. Dedicated integration check verifies 28,073 unique question IDs, 1,619 renderable image references, existing local assets and visual share routes.
- Full legacy static validation remains FAIL (179 issues: 78 invalid legacy difficulty values, one short legacy stem, 100 retained Dermatology questions without supplied distractor explanations). No missing explanation content invented; source content preserved. The GitHub workflow runs this validator and may fail until editorial issues are resolved.
- Browser navigation was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). No actual browser zoom or remote network test can be certified. 40 legacy questions use 27 local images; the other 1,579 image references are remote, not bundled as image bytes. Internet connectivity and source permissions may affect display.
- Preliminary audit does not prove image-question matching, all medical facts, authorship, commercial reuse or perceptual uniqueness. 766 retained HOLD rows, 789 PRIORITY_REVIEW, 24 SOURCE_CAPTION_CANDIDATE, 40 LOCAL_VISUAL_CANDIDATE. Six retained rows still have an OCT/fundus review flag. Do not describe these as independently verified.
- Excluded records are not imported into active banks. Audit and ID mapping included in review-data for traceability.

## Upload
Extract this ZIP and upload its contents at repository root (index.html must be at root). Use a preview branch first. Do not publish medically unreviewed or rights-uncleared materials.
