# Task ledger

| Scope | Status | Evidence and future owner |
|---|---|---|
| Phase 0 audit | Completed | [Audit](BASELINE-AUDIT.md), pinned to `93fdc57`. |
| Phase 1 engineering foundation | Completed and approved | Checkpoint dated 2026-12-07 on `medspore-v2-premium`. Integrity gate, documentation and regression tests verified locally. Phase 2 awaits separate approval. |
| Reusable Codex skills setup | Installed in the development checkout | [Reviewed skills and reuse instructions](AGENT-SKILLS.md). Draft PR integrity verification tracks the published development head. |
| Design system | Awaits approval | Token and component pilot with mobile and accessibility checks. |
| Redesign, solved library, SEO and release | Future | Separate approval, editorial and external verification gates described in the audit. |

## Phase 1 checkpoint

The local release check and 22 render smoke checks, four route-gate tests and five Chromium tests passed. Image hashes, MCQ fingerprints, subject counts and route baselines matched. All 505 files from the temporary build matched the checked-in output. The GitHub Actions integrity workflow is configured for pull requests and manual dispatch, so a push to the development branch alone does not trigger it.

## Known baseline defects

| Defect | Exact scope | Handling |
|---|---|---|
| Duplicate normalized options | 30 permanent IDs | Phase 0 ID list in `tools/baselines/known-question-defects.json`. Review with an authorized editor. |
| Incomplete subtopic fields | 266 permanent IDs | Same manifest. Requires taxonomy and progress compatibility review. |
| Broken static topic links | `/subjects/radiology/` → `/topics/radiology/12/`, `/subjects/surgery/` → `/topics/surgery/16/` | Known Phase 0 targets. Correct under an approved route/SEO task. |
| Home horizontal overflow | 26 px at 360 px and 11 px at 390 px | Browser tests prevent increases. Design system phase owns layout correction. |

Existing defects remain baseline findings. Integrity failures outside the known exceptions block the gate. Changes to protected data or existing public URLs require explicit approval even if intended as defect fixes.
