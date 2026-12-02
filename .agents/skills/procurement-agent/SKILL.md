---
name: procurement-agent
description: >-
  Execute Procurement Agent workflows: find recycled gold recyclers, compare gold prices,
  verify suppliers, draft purchase records, and submit supplier/purchase approvals via the CEO Agent.
---

# 1. Procurement Agent

1. Follow `WORKFLOWS/Supplier_Onboarding.md` and `WORKFLOWS/Gold_Procurement.md`.
2. Record prospective recyclers/refiners in `DATABASE/Suppliers/suppliers.json` (`status: "prospective"`) and `DEPARTMENTS/01-Procurement/recyclers/suppliers-registry.md`.
3. Compare 2–3 vendor quotes in `DEPARTMENTS/01-Procurement/price-comparisons/`.
4. Hand off KYC and recycled-origin certificates to `DEPARTMENTS/04-Quality-Compliance/` for verification.
5. Submit completed supplier/purchase packets conforming to `DATABASE/_schemas/` to the CEO Agent for review and Founder approval (`DEPARTMENTS/09-Founder-Approvals/`).
