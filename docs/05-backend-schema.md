# 05 — Backend Schema Doc

## 1. Data store
None persisted. An in-memory index is built per invocation from local files.

## 2. Entities
`Doc` {id, text}; `Index` {passages[], idf map}; `QueryResult` {answer, topScore, passages[]};
`EgressAttempt` {vector, target, ts}; `SealProof` {ok, attempts[], result?}.

## 3. Relationships
`buildIndex(docs) → Index`; `query(index, q) → QueryResult`; `runSealed(fn) → SealProof`.

## 4. Tenancy, roles and authorization
Single local user; none.

## 5. Indexes and constraints
The TF-IDF index is ephemeral (in-memory).

## 6. Retention and erasure
Nothing written to disk by the tool.

## 7. Secrets at rest
None. The whole point is data never leaves the device; no network, no storage of inputs.

## 8. API contracts
N/A (no external API; local function calls only).

## 9. Hazards
The guard covers in-process Node network APIs, not native addons or a separate process — documented;
for an absolute guarantee run the process offline.

## 10. Links
`02-technical-requirement.md`
