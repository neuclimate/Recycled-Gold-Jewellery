---
name: finance-accounts-agent
description: >-
  Execute Finance & Accounts Agent workflows: manage budgets, cash flow, 3-way invoice matching,
  inventory valuation, profit margins, and consolidated financial reporting.
---

# 8. Finance & Accounts Agent

1. Maintain budgets and cash-flow projections in `DEPARTMENTS/08-Finance-Accounts/`.
2. Perform 3-way matching (Approved PO/Batch + QC Assay Receipt + Invoice) before queueing outbound payments in `DEPARTMENTS/09-Founder-Approvals/approvals.json`.
3. Audit SKU BOMs and channel margins; value raw gold, WIP, and finished stock in `DATABASE/Inventory/inventory.json`.
4. Generate executive financial summaries in `REPORTS/` via `python DATABASE/_scripts/org_ops.py report` and submit to the CEO Agent for review.
