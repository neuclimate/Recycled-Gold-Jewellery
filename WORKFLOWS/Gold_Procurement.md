# Workflow: Gold Procurement

**Owner**: 1. Procurement Agent (`DEPARTMENTS/01-Procurement/`)  
**Collaborators**: 4. Quality & Compliance, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gates**: Gate 2 (Gold Purchase) & Gate 3 (Supplier Payment)

## Steps
1. **Requirement Intake**: CEO Agent receives gold demand (karatage, form, gram weight) from Design/Manufacturing and assigns Procurement.
2. **Multi-Vendor Price Comparison**: Procurement obtains quotes from at least 2–3 Founder-approved recycled gold suppliers (`status: "approved"`), logging spot benchmark, refining premium, assay/shipping fees, and lead time in `DEPARTMENTS/01-Procurement/price-comparisons/`.
3. **Budget & Cash Validation**: Finance & Accounts verifies working capital availability and unit-cost impact.
4. **Founder Purchase Checkpoint (Gate 2)**: Procurement drafts a `gold_lot` (`LOT-YYYYMMDD-xxx`, `status: "pending_founder"`) and CEO submits `APR-xxx` (`category: "purchase"`). No PO may be placed until approved.
5. **Receipt, Assay & Traceability**: Upon delivery, Quality & Compliance performs XRF/fire-assay testing (`assay_verified: true`, `assay_purity_pct`) and verifies the lot's `recycled_origin_cert_ref` before transitioning the lot to `verified_in_stock`.
6. **3-Way Match & Payment Gate (Gate 3)**: Finance matches Approved PO + QC Assay Receipt + Supplier Invoice and submits `APR-xxx` (`category: "payment"`) for Founder authorization.
