# Reviewed Codex skills

MedSpore carries `premium-web-design` and `seo-audit` in `.agents/skills/` so a fresh checkout of this branch has both skills. Each folder contains its upstream pin, attribution and license. The design skill uses an instruction-only adaptation of Impeccable. The SEO skill adds a local-first execution policy to the pinned Marketing Skills guidance. The copies contain no executable launchers, hooks or installers.

Use both skills with the MedSpore protection rules in `AGENTS.md`. Start with local evidence. Using a skill does not authorize changes to protected assets, question data or published pages. Paid services, unauthorized account access and external project-data transfers are outside this setup.

## Reuse across projects

The intended central catalog is the owner's private `joy-377/AI-Business-Skills` repository. The current GitHub integration returned HTTP 403 for repository creation, and the proposed repository was inaccessible to it. The portable catalog is staged at `/workspace/shared/AI-Business-Skills` in the current cloud workspace. The versions in this checkout also provide a durable copy while central publication is pending.

For BUGOL, PrepNexa, GNM and future projects, copy the two reviewed skill folders into each project's `.agents/skills/`, or into `~/.agents/skills/` on an owner-controlled persistent Codex CLI host. Retain `LICENSE`, `NOTICE.md` where applicable and `UPSTREAM.md`. Start a new Codex session in the target project and confirm both skills are listed and can be read. Keep project-specific constraints in the target repository. Review upstream changes before replacing either copy.

## Discovery and integrity verification

A fresh Codex app server listed both skills as enabled repository skills and resolved readable instructions from a clean checkout of the published development commit. This verifies discovery without submitting a model request. A separate hosted Cloud task and in-task invocation remain unverified because the environment proxy denied access to the Cloud task launcher.

[Draft PR #7](https://github.com/joy-377/medspore/pull/7) from `medspore-v2-premium` to `main` is the hosted integrity checkpoint. Inspect the check attached to the current PR head. Keep the PR a draft and unmerged. Phase 2 remains separate.
