---
name: manufacturing-agent
description: >-
  Execute Manufacturing & Production Agent workflows: coordinate approved goldsmiths,
  track production batches, reconcile gold weights, and manage delivery timelines.
---

# 3. Manufacturing Agent

1. Follow `WORKFLOWS/Jewellery_Production.md`.
2. Confirm Founder release approval (`APR-xxx`) in `DEPARTMENTS/09-Founder-Approvals/approvals.json`, approved goldsmith status (`SUP-xxx`), and verified lot status (`LOT-xxx`) before starting work.
3. Track batch stages and gold conservation (`gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g`) in `DATABASE/Inventory/inventory.json` and `DEPARTMENTS/03-Manufacturing/production-batches/batch-tracker.md`.
4. Hand off finished pieces to `DEPARTMENTS/04-Quality-Compliance/` and submit completion summary to the CEO Agent.
