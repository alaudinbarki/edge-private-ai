# MVP Spec — Edge / on-device private AI

_Open-source core + commercial app. Fits the Ghostwall (no-tracking) ethos._

## Goal
One genuinely useful on-device AI capability that provably sends nothing out.

## In scope (MVP)
- One capability: local document / notes Q&A (load files → ask → answer), fully on-device.
- A small local model runtime (no cloud calls).
- A **"zero egress" proof**: a built-in check / instructions showing no outbound network during use.

## Out of scope (later)
Many capabilities, mobile build, model fine-tuning, a paid tier.

## Architecture
A local small-model runtime + a retrieval step over the user's files, all local. Open-source the core
so the "nothing leaves your device" claim is auditable (that's the trust moat).

## Tech
A local inference runtime (e.g., llama.cpp / Ollama / on-device), a small model, a desktop shell.

## Success test
Works fully offline (airplane mode); a network monitor shows zero outbound data during a Q&A session.

## First validation
Ask privacy-sensitive pros (legal/health/finance, GrapheneOS/r-privacy) if "provably nothing leaves your
device" changes what they'd put into AI.
