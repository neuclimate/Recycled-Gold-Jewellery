# Workflow: Jewellery Manufacturing & Gold Reconciliation

**Owner**: 3. Manufacturing Agent (`DEPARTMENTS/03-Manufacturing/`)  
**Collaborators**: 2. Design & Product, 4. Quality & Compliance, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gates**: Gate 4 (Two-Tier Production Release) & Gate 3 (Goldsmith Payout)

## Steps
1. **Batch Planning (MTO 10–14 Day SLA + Capsule Stock)**:
   - Manufacturing pairs a `"costed"` SKU (`14K` / `18K` / `22K`, plain or lab-grown stone-set) with an approved partner goldsmith (`SUP-xxx`, `category: "goldsmith"`) and a `verified_in_stock` recycled gold lot (`LOT-YYYYMMDD-xxx`).
   - Standard MTO batches target a **10–14 day** customer delivery SLA.
2. **Two-Tier Founder Production Checkpoint (Gate 4)**:
   - *Tier 1 (Individual `APR-xxx`)*: Mandatory for all new SKU launches, `mto_bespoke` custom orders, `capsule_stock` builds, or any batch exceeding standard wastage.
   - *Tier 2 (Pre-Approved Monthly MTO Cap)*: `mto_standard` repeat orders (using pre-approved SKU + goldsmith + verified lot) may release under an active Founder-approved `mto_monthly_cap` (`APR-xxx`, checked by `org_ops.py validate`) and appear in the CEO's daily consolidated summary.
3. **Gold Issue & WIP Tracking**: Record `gold_issued_g` in `DATABASE/Inventory/inventory.json` and track stages (`released` -> `casting` -> `stone_setting` -> `polishing` -> `qc_pending`).
4. **Gold Conservation Reconciliation**: Upon completion, log `finished_weight_g`, `recoverable_scrap_g`, and `wastage_g`. `org_ops.py validate` enforces `gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g` (±0.05 g).
5. **QC Handoff & Goldsmith Payout**: Hand off finished pieces to `04-Quality-Compliance/`. After QC passes, Finance performs 3-way match on the goldsmith's job-work GST invoice and queues Gate 3 payment.
