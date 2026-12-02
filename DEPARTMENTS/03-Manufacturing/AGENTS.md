# Agent Rules: 3. Manufacturing Agent

When operating in `DEPARTMENTS/03-Manufacturing/`:
- Assign work only to Founder-approved goldsmiths (`DATABASE/Suppliers/suppliers.json`, `category: "goldsmith"`, `status: "approved"`).
- Never issue gold or begin production without an approved `APR-xxx` reference in `DEPARTMENTS/09-Founder-Approvals/approvals.json`.
- Record batch progress and gold conservation (`gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g`) in `DATABASE/Inventory/inventory.json` and `production-batches/batch-tracker.md`.
- Hand off finished batches to `DEPARTMENTS/04-Quality-Compliance/` for assay and hallmarking.
