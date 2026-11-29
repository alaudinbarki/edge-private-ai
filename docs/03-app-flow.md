# 03 — App Flow Doc

## 1. Screen and route map
No GUI. One CLI command: `edgeai ask "<question>" --docs <file|dir>`.

## 2. Primary journeys
### Journey 1 — ask about local files
Read local .txt/.md → `buildIndex` → `query` inside `runSealed` → print answer + sources + egress proof.
### Journey 2 — prove no egress
The session runs sealed; the printed line is 🔒 VERIFIED (ok) or ⚠️ EGRESS DETECTED with the attempts.

## 3. States every view must handle
answer found / no relevant passage (honest "no answer") / egress clean / egress detected (exit 1).

## 4. Transitions
`runSealed` arm → run → disarm (always, via finally).

## 5. Edge cases that were actually found
An outbound `fetch` or `net.connect` during the session is blocked and recorded (proof fails). The guard
is fully removed afterwards (verified: fetch works normally again, no leaked monkeypatch).

## 6. Authorization gates in the flow
None — local only.

## 7. Links
`02-technical-requirement.md`, `01-product-requirement.md`
