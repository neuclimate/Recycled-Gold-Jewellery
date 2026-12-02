# Company Policies — Recycled Gold Jewellery

## 1. Governance & Approval Gates
No agent may execute or finalize the following without an approved `APR-xxx` entry in `DEPARTMENTS/09-Founder-Approvals/approvals.json` and `pending-approvals.md`:
- **Supplier Selection**: Onboarding, contracting, or disqualifying recyclers, refiners, assay labs, or goldsmiths.
- **Purchases**: Recycled gold, gemstones, findings, packaging, equipment, or vendor contracts.
- **Payments**: Bank transfers, supplier settlements, goldsmith payouts, ad spend, or out-of-policy refunds.
- **Production**: Releasing CAD specifications or gold batches to manufacturing.
- **Launches & Major Decisions**: Pricing policy changes, collection launches, and legal/compliance filings.

## 2. Recycled Gold & Traceability Policy
- Never assume gold purity, supplier authenticity, or sustainability certification without verified documentary proof (`DATABASE/Suppliers/suppliers.json` and `DATABASE/Inventory/inventory.json`).
- Every production batch must reconcile:
  `gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g` (validated automatically by `DATABASE/_scripts/org_ops.py validate` within `0.05 g` tolerance).
- No piece may be listed or sold without statutory hallmarking (`BIS_HUID`, `UK_ASSAY`, `EU_COMMON`, or approved regional mark) and a passing `Trace ID` (`TRC-xxx`).

## 3. Anti-Duplication & Audit Controls
- Every active `Lot ID`, `SKU`, `Batch ID`, or `Order ID` is locked to one owning agent in `DEPARTMENTS/00-CEO-Orchestrator/delegations/task-locks.json`.
- Every specialist deliverable must pass CEO Agent review (`DEPARTMENTS/00-CEO-Orchestrator/reviews/output-reviews.md`) and append an immutable audit event to `DATABASE/Audit_Trail/audit-log.jsonl`.
