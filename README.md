# MedSpore V2.8 public release build

This branch includes the eligible release inputs and source for the interactive app and static solved pages. The full protected bank, excluded media and private review records live in the master workspace. Use the master release projection to update eligibility and regenerate packs when the scope changes.

Run `npm test` with Node 22 to check the public bank, packs, question fingerprints, approved assets and whether the committed HTML can be regenerated exactly. Run `npm run build` to regenerate pages, then `npm run pages:build` to validate and stage the runtime in a fresh `.pages-output` directory. Configure the existing Pages project to publish that directory after checking its rollout and rollback settings.

Image questions use the same generator as text questions. Original MedSpore illustration credits and exact open waveform attribution are preserved in the released pages. Publication does not certify independent clinical review. Held articles retain a neutral notice at their stable URLs. Older offline packs are evicted so they cannot reload excluded records. User progress remains in the existing storage.
