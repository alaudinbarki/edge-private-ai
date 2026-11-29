# 01 — Product Requirement Doc (PRD)

## 1. What this is
`edge-private-ai` answers questions about your local files fully on-device and proves nothing left the
machine. Local retrieval + extractive answers, plus a zero-egress guard that blocks and records any
outbound network during a session. For privacy-sensitive users (legal, health, finance, journalism);
open core, with a polished paid app as the eventual commercial layer.

## 2. Who it is for (personas)
| Persona | Their job | What they need | Must never have to do |
|---|---|---|---|
| Privacy-sensitive pro | use AI on sensitive docs | answers + proof of no egress | paste private data into cloud AI |
| Auditor/skeptic | trust the no-leak claim | open, verifiable code | take the claim on faith |

## 3. Problems it solves
- "I won't put this into cloud AI" → everything runs locally.
- "How do I know it didn't phone home?" → `runSealed()` blocks+records egress and prints a proof.

## 4. Goals and metrics
| Goal | Metric | Measured where | Value (2026-11-29) |
|---|---|---|---|
| Local Q&A works | retrieval tests | `npm test` | pass |
| Egress provably blocked | guard blocks fetch+socket, disarms | `npm test` | 8/8 |

## 5. In scope / out of scope
| In scope | Out of scope (and why) |
|---|---|
| local TF-IDF retrieval + extractive answers; zero-egress guard; CLI | a bundled generative LLM — plug a local model (llama.cpp/Ollama) on top |
| | mobile build, fine-tuning, paid tier — fast-follow |

## 6. Constraints and non-negotiables
- No network of its own; the guard must block the main Node vectors (fetch/http/https/net/dns).
- No fabrication: no relevant passage → say so, don't invent an answer.
- Open source so the "nothing leaves your device" claim is auditable.

## 7. Success and stop conditions
- Done when: a local Q&A session returns an answer with sources and prints "🔒 zero egress VERIFIED".
- Stop and ask before: adding any outbound call or telemetry.

## 8. Links
`02-technical-requirement.md`, `03-app-flow.md`, `06-implementation-plan.md`
