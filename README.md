# edge-private-ai — on-device Q&A you can prove stays on-device

> Ask questions about your own files locally — and get a **proof that nothing left the machine**.
> For legal, health, finance, journalism: the data you won't paste into cloud AI.

```bash
npm install && npm run build
edgeai ask "what is our refund policy?" --docs ./my-notes
```

```
Q: what is our refund policy?

A: Our refund policy allows returns within 30 days.
Sources:
  • handbook.md

🔒 zero egress VERIFIED — nothing left this device during the session
```

## Two parts

1. **Local answers** — a fully-local TF-IDF index over your `.txt`/`.md` files returns the most
   relevant passages (extractive). No model download, no network. If nothing matches, it says so
   instead of fabricating an answer.
2. **Zero-egress proof** — the whole session runs inside `runSealed()`, which intercepts and **blocks**
   the standard Node network vectors (`fetch`, `http`/`https`, `net` sockets, `dns`) and records any
   attempt. `🔒 VERIFIED` means nothing tried to phone home.

```ts
import { runSealed } from "edge-private-ai";
const proof = await runSealed(() => answerLocally(question)); // proof.ok === true ⇒ zero egress
```

## Honest scope

- Retrieval + **extractive** answers, not a generative LLM. Plug a **local** small model (llama.cpp /
  Ollama) on top for generated answers — the egress proof then also guarantees *it* didn't call out.
- The guard covers in-process Node network APIs — a strong, auditable guarantee, **not** a kernel
  sandbox. For an absolute guarantee, also run the process offline / with no network access.
- **Open source on purpose:** "nothing leaves your device" is only believable if the code is auditable.
  That auditability is the trust moat.

## Develop

```bash
npm test        # node:test — local retrieval, egress guard (blocks fetch + sockets, disarms cleanly)
npm run build
```

## License

MIT © 2026 Alauddin (Createch Agency)
