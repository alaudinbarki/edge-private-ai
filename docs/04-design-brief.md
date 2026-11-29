# 04 — Design Brief Doc

## 1. Direction
CLI only. Output: Q/A block, a Sources list, and a prominent egress-proof line (🔒 VERIFIED / ⚠️ DETECTED).

## 2. Tokens — where they live
N/A (no visual design system).

## 3. Components
Answer block; Sources bullets; the egress proof line (the product's signature moment).

## 4. Layout
Plain terminal text.

## 5. Accessibility (measured)
The lock emoji is paired with the words "zero egress VERIFIED" — not icon-only.

## 6. Copy voice
Trust-forward and exact: "nothing left this device during the session"; honest about extractive-not-generative.

## 7. Known debt and where it should go
Extractive answers only (plug a local model for generative); the guard covers in-process Node APIs, not
a kernel sandbox (run offline for an absolute guarantee). Both stated in the README.

## 8. Links
`03-app-flow.md`, `01-product-requirement.md`
