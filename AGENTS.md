# MedSpore development instructions

Use the current checkout and a dedicated development branch for major changes. Each Cloud task is already isolated. Create a worktree only on explicit request. Read [project context](docs/PROJECT-CONTEXT.md), [requirements](docs/MASTER-REQUIREMENTS.md), and the [task ledger](docs/TASK-LEDGER.md) before making changes. Use the [QA checklist](docs/QA-CHECKLIST.md) for verification.

## Mandatory MedSpore Protection Rules

1. Preserve all existing image binaries, filenames, paths, SHA-256 hashes, attribution records and question-to-image mappings.
2. Never delete, regenerate, compress, rename, relocate or replace existing images without explicit user approval.
3. Preserve permanent MCQ IDs, question data, taxonomy mappings and user progress.
4. Preserve existing website features, Firebase functionality, PWA behavior and indexed URLs.
5. Establish a baseline of question counts, image hashes, routes and functionality before major development.
6. Use a separate development branch for major changes.
7. Never push to main, merge or deploy to production without explicit user approval.
8. Never use paid APIs or purchase additional credits without approval.
9. Protect credentials, secrets and private user data.
10. Avoid unnecessary dependencies and repository copies.
11. Verify image integrity, MCQ integrity, build success and browser functionality after changes.
12. Report actual test results and unresolved limitations honestly.
13. Deliver only necessary changed files without repackaging unchanged images.

Treat the reviewed baseline files under `tools/baselines/` as protection inputs. Any update needs explicit approval for the underlying change and a reviewable before-and-after comparison.

For V2.4 generated content, first build outside the checkout and compare with `python3 -B tools/check_build.py <directory>`. Use the [release and maintenance guide](docs/RELEASE-READINESS.md) for layout, caching, editorial and publication changes. Keep private review evidence and credentials outside the web root.
