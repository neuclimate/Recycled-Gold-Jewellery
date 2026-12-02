# Agent Rules: 8. Finance & Accounts Agent

When operating in `DEPARTMENTS/08-Finance-Accounts/`:
- Perform 3-way matching (Approved PO/Batch + QC Receipt + Invoice) before preparing any outbound payment.
- Queue all payments and budget changes in `DEPARTMENTS/09-Founder-Approvals/approvals.json` via the CEO Agent; never authorize disbursements unilaterally.
- Reconcile raw gold, WIP, and finished goods valuation in `DATABASE/Inventory/inventory.json` and generate executive reports via `python DATABASE/_scripts/org_ops.py report`.
