# edge-private-ai — Implementation Plan

**Goal:** One genuinely useful on-device AI capability (local document Q&A) that **provably** sends
nothing out. Spec: [`./MVP-SPEC.md`](./MVP-SPEC.md).

**Architecture:** `retrieve.ts` — fully-local TF-IDF retrieval + extractive answer (no model, no
network). `egress.ts` — `runSealed(fn)` intercepts fetch/http/https/net/dns, blocks + records any
outbound attempt, restores after; returns a proof. `cli.ts` — `ask` runs the whole Q&A inside the seal.

**Tech:** TypeScript, Node ≥18 ESM, no runtime deps.

## Tasks (TDD)
1. **retrieve.ts** — buildIndex/query; rarer terms weighted (tf-idf); no match ⇒ empty answer (no fabrication).
2. **egress.ts** — runSealed proves zero egress for a local session; blocks + records fetch and socket
   attempts; fully disarms afterwards.
3. **cli.ts** — ask "q" --docs <file|dir>; prints answer, sources, and the egress proof.
4. Package, README, MIT.

## Honesty
Retrieval + extraction, NOT a generative LLM — plug a local small model on top for generated answers.
The egress guard covers in-process Node network APIs (strong + verifiable); for an absolute guarantee
also run offline. Open core so the "nothing leaves your device" claim is auditable (the trust moat).

## Review focus
No-match returns empty, never fabricates; the guard records AND blocks; the guard is fully removed after
the session (no leaked monkeypatch).
