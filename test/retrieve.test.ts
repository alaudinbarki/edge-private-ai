import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIndex, query, type Doc } from "../src/retrieve.js";

const docs: Doc[] = [
  { id: "handbook", text: "Our refund policy allows returns within 30 days. Shipping is free over $50." },
  { id: "security", text: "All data is encrypted at rest. We never sell your personal information." },
  { id: "hours", text: "Support is available Monday to Friday, 9am to 5pm." },
];

test("query returns the most relevant passage and cites its source doc", () => {
  const idx = buildIndex(docs);
  const r = query(idx, "what is the refund policy?", 1);
  assert.equal(r.passages[0].docId, "handbook");
  assert.match(r.answer, /30 days|returns/i);
});

test("rarer query terms outweigh common ones (tf-idf)", () => {
  const idx = buildIndex(docs);
  const r = query(idx, "is my data encrypted", 1);
  assert.equal(r.passages[0].docId, "security");
});

test("a question with no match returns a low/empty answer, not a fabrication", () => {
  const idx = buildIndex(docs);
  const r = query(idx, "quantum teleportation schedule", 2);
  assert.equal(r.answer.length === 0 || r.topScore === 0, true);
});

test("empty index answers nothing", () => {
  const r = query(buildIndex([]), "anything", 3);
  assert.equal(r.passages.length, 0);
  assert.equal(r.answer, "");
});
