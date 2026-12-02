# Workflow: Jewellery Manufacturing & Gold Reconciliation

**Owner**: 3. Manufacturing Agent (`DEPARTMENTS/03-Manufacturing/`)  
**Collaborators**: 2. Design & Product, 4. Quality & Compliance, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gates**: Gate 4 (Production Release) & Gate 3 (Goldsmith Payout)

## Steps
1. **Batch Planning**: Manufacturing pairs a `"costed"` SKU with an approved goldsmith (`SUP-xxx`, `category: "goldsmith"`, `status: "approved"`) and a `verified_in_stock` recycled gold lot (`LOT-YYYYMMDD-xxx`), creating `BATCH-xxx` (`stage: "pending_founder"`).
2. **Founder Production Checkpoint (Gate 4)**: CEO reviews the batch plan and submits `APR-xxx` (`category: "production"`). Manufacturing must **not** issue gold or start work without Founder approval.
3. **Gold Issue & WIP Tracking**: Record exact `gold_issued_g` in `DATABASE/Inventory/inventory.json` and track workshop stages (`released` -> `casting` -> `stone_setting` -> `polishing` -> `qc_pending`).
4. **Gold Weight Reconciliation**: Upon completion, Manufacturing logs `finished_weight_g`, `recoverable_scrap_g`, and `wastage_g`. `org_ops.py validate` enforces `gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g` (±0.05 g).
5. **QC Handoff & Goldsmith Settlement**: Hand off finished batch to `04-Quality-Compliance/`. Once QC passes, Finance validates the goldsmith invoice against batch reconciliation and queues payment under Gate 3.
