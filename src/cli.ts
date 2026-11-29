#!/usr/bin/env node
/**
 * edgeai — ask questions about your local files, fully on-device, with a proof
 * that nothing left the machine.
 *
 *   edgeai ask "your question" --docs <file-or-dir> [--k 3]
 *
 * Reads .txt/.md files locally, answers by local retrieval, and runs the whole
 * session inside a zero-egress guard — printing the proof.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { buildIndex, query, type Doc } from "./retrieve.js";
import { runSealed } from "./egress.js";

function flag(argv: string[], n: string): string | undefined {
  const i = argv.indexOf(n);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : undefined;
}
function collect(path: string): Doc[] {
  const st = statSync(path);
  if (st.isFile()) return [{ id: path, text: readFileSync(path, "utf8") }];
  const docs: Doc[] = [];
  for (const name of readdirSync(path)) {
    if ([".txt", ".md", ".markdown"].includes(extname(name).toLowerCase())) {
      docs.push({ id: name, text: readFileSync(join(path, name), "utf8") });
    }
  }
  return docs;
}

async function main(argv: string[]): Promise<void> {
  if (argv[0] !== "ask") { process.stderr.write('usage: edgeai ask "question" --docs <file-or-dir> [--k 3]\n'); process.exit(2); }
  const question = argv[1];
  const docsPath = flag(argv, "--docs");
  if (!question || !docsPath) { process.stderr.write('usage: edgeai ask "question" --docs <file-or-dir>\n'); process.exit(2); }
  const k = Number(flag(argv, "--k") ?? 3);

  const proof = await runSealed(() => {
    const idx = buildIndex(collect(docsPath));
    return query(idx, question, k);
  });
  const r = proof.result!;

  process.stdout.write(`\nQ: ${question}\n\n`);
  if (r.answer) {
    process.stdout.write(`A: ${r.answer}\n\nSources:\n`);
    for (const p of r.passages) process.stdout.write(`  • ${p.docId}\n`);
  } else {
    process.stdout.write("A: (no relevant passage found in your files — not fabricating an answer)\n");
  }
  process.stdout.write(`\n${proof.ok ? "🔒 zero egress VERIFIED — nothing left this device during the session" : "⚠️ EGRESS DETECTED: " + JSON.stringify(proof.attempts)}\n`);
  if (!proof.ok) process.exit(1);
}
main(process.argv.slice(2)).catch((e) => { process.stderr.write(`edgeai: ${(e as Error).message}\n`); process.exit(1); });
