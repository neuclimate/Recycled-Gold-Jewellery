# Workflow: Jewellery Production

**Owner**: 3. Manufacturing Agent  
**Collaborators**: 2. Product & Design, 4. Quality & Compliance, 8. Finance & Accounts  
**Final Approver**: Human Founder / Director

## Steps
1. **Design & Costing Package (`02-product-design/`)**: Finalize CAD brief, SKU specification, BOM, and target unit cost; validate margin with `08-finance-accounts/`.
2. **Batch Plan (`03-manufacturing/`)**: Select approved goldsmith, assign recycled gold lot (`Trace ID`), and establish wastage norm and delivery timeline.
3. **Founder Production Release (`09-founder-director/`)**: Submit batch release request to `09-founder-director/pending-approvals.md`. Production begins only after explicit approval.
4. **Gold Issue & WIP Tracking (`03-manufacturing/`)**: Record gold issued, track production stages, and reconcile finished weight + recoverable scrap upon completion.
5. **QC, Hallmarking & Inventory Handoff (`04-quality-compliance/`)**: Verify purity, complete statutory hallmarking, issue traceability/authenticity docs, and move finished SKUs to `DATABASE/Inventory/` and `DATABASE/Products/`.
