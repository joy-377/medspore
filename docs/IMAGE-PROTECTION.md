# Image protection

The audited checkout contains 8,023 protected images. [The compact image manifest](../tools/baselines/images.tsv) records path, SHA-256, associated permanent question IDs and explanation-visual question IDs per asset. [Registry hashes](../tools/baselines/registry-hashes.json) pin the image credit inventories and related data. Full Phase 0 evidence also records sizes, dimensions or SVG view boxes and attribution references.

Run `node tools/check-integrity.mjs` from the repository. The check validates file bytes and paths, both media mappings, attribution and related question fingerprints. Review changes against the audited manifest before any release. Leave protected mappings and binaries intact unless explicitly authorized. For an approved update, document the image and affected IDs, rights evidence, the old and new digest, and the reason for the change before updating the baseline. Do not include unchanged binaries in delivery.
