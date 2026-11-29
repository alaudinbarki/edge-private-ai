# 06 — Implementation Plan

## 1. Phases
Built 2026-11-29 via TDD: retrieve → egress guard → cli → package/docs. Complete.

## 2. Remaining tasks
Plug in a local generative model (llama.cpp/Ollama); a desktop shell; mobile; a paid polished app.

## 3. Dependencies and sequencing
Generative answers depend on choosing a local runtime; the paid app depends on validated demand (privacy pros genuinely withhold data from cloud AI).

## 4. Rollout and cutover
Published 2026-11-29 as a public MIT repo (github.com/alaudinbarki/edge-private-ai). Launch to privacy communities (GrapheneOS, r/privacy, r/LocalLLaMA).

## 5. Rollback
CLI/library; revert via npm/git.

## 6. Risks and mitigation
On-device quality below cloud → pick tasks where local suffices. Commodity runtimes → win on trust + polish + the egress proof.

## 7. Definition of done
8/8 tests, tsc clean, smoke verified (local answer + egress proof), ship-check clean. Met.

## 8. Decision log (declined work)
Declined for MVP: bundling an LLM (kept it extractive + pluggable, no multi-hundred-MB model); a kernel sandbox (documented that offline is the absolute guarantee).

## 9. Links
`01-product-requirement.md`, `02-technical-requirement.md`
