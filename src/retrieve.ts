/**
 * Fully-local document retrieval + extractive answer. No model, no network — it
 * ranks sentences by TF-IDF overlap with the question and returns the best ones
 * verbatim (extractive). Honest: this is retrieval + extraction, not a generative
 * LLM; plug a local small model in on top for generative answers. Zero deps.
 */

export interface Doc {
  id: string;
  text: string;
}

interface Passage {
  docId: string;
  text: string;
  tokens: string[];
}

export interface Index {
  passages: Passage[];
  idf: Map<string, number>;
}

function tokenize(s: string): string[] {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
}

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
}

export function buildIndex(docs: Doc[]): Index {
  const passages: Passage[] = [];
  for (const d of docs) {
    for (const s of sentences(d.text)) passages.push({ docId: d.id, text: s, tokens: tokenize(s) });
  }
  const df = new Map<string, number>();
  for (const p of passages) {
    for (const t of new Set(p.tokens)) df.set(t, (df.get(t) ?? 0) + 1);
  }
  const N = passages.length;
  const idf = new Map<string, number>();
  for (const [t, d] of df) idf.set(t, Math.log((N + 1) / (d + 1)) + 1);
  return { passages, idf };
}

export interface QueryResult {
  answer: string;
  topScore: number;
  passages: { docId: string; text: string; score: number }[];
}

export function query(index: Index, question: string, k = 3): QueryResult {
  const qTokens = tokenize(question);
  const scored = index.passages.map((p) => {
    let score = 0;
    const pset = new Set(p.tokens);
    for (const t of new Set(qTokens)) {
      if (pset.has(t)) score += index.idf.get(t) ?? 0;
    }
    return { docId: p.docId, text: p.text, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, k).filter((s) => s.score > 0);
  const answer = top.map((t) => t.text).join(" ");
  return { answer, topScore: top[0]?.score ?? 0, passages: top };
}
