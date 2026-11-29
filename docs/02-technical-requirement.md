# 02 — Technical Requirement Doc (TRD)

## 1. Stack (measured 2026-11-29)
TypeScript, Node ≥18 (ESM). Zero runtime deps. Dev: `typescript` ^5.6, `tsx` ^4.19, `@types/node`.
Tests via `node:test` (tsx). Build via `tsc` → `dist/`.

## 2. Architecture
`retrieve.ts` builds a local TF-IDF index over sentences and returns the best-matching passages
(extractive). `egress.ts` `runSealed(fn)` arms interception on fetch/http/https/net/dns, runs `fn`,
records+blocks any attempt, then restores the originals and returns a proof. The CLI runs the whole
Q&A inside the seal.

## 3. Components and responsibilities
- `src/retrieve.ts` — `buildIndex`, `query` (tf-idf; no match → empty answer, no fabrication).
- `src/egress.ts` — `runSealed`, `EgressBlocked`; patches via `createRequire` + global fetch; restores in `finally`.
- `src/cli.ts` — `edgeai ask "q" --docs <file|dir> [--k]`.

## 4. Interfaces
CLI: `edgeai ask "<question>" --docs <file-or-dir> [--k 3]`. Library: `buildIndex`, `query`, `runSealed`, `EgressBlocked`.

## 5. Non-functional requirements
No egress during a sealed session (verified); guard fully removed after the session; deterministic retrieval.

## 6. Integrations and external dependencies
None (reads local `.txt`/`.md` files).

## 7. Configuration and kill switches
`--docs` path, `--k` top-k. No network config (by design).

## 8. Environments, build and run
`npm install`; `npm test`; `npm run build` → `dist/`; `bin: edgeai → dist/cli.js`.

## 9. Links
`01-product-requirement.md`, `03-app-flow.md`, `05-backend-schema.md`
