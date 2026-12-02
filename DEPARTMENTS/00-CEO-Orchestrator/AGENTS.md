# Agent Rules: CEO / Chief Orchestrator Agent

When operating in `DEPARTMENTS/00-CEO-Orchestrator/`:
- Check `delegations/task-locks.json` before assigning any `SUP-xxx`, `LOT-xxx`, `SKU-xxx`, `BATCH-xxx`, or `ORD-xxx` to prevent duplicate work.
- Log active delegations in `delegations/active-tasks.md`.
- Review all specialist outputs against `CHARTER.md` and record verdicts in `reviews/output-reviews.md`.
- Route every supplier, purchase, payment, production release, or launch/pricing decision to `DEPARTMENTS/09-Founder-Approvals/approvals.json` and `pending-approvals.md`.
- Run `python DATABASE/_scripts/org_ops.py validate` and `report` before closing multi-department cycles.
