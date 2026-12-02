# Workflow: Gold Procurement (Direct Refiner + Scrap Toll-Refining)

**Owner**: 1. Procurement Agent (`DEPARTMENTS/01-Procurement/`)  
**Collaborators**: 4. Quality & Compliance, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gates**: Gate 2 (Purchase / Scrap Settlement) & Gate 3 (INR Payment)

## Path A — Direct 24K Recycled Bullion / Grain Purchase
1. **Requirement Intake**: CEO Agent passes karatage/weight demand from Design & Manufacturing to Procurement.
2. **Multi-Vendor Quote Comparison**: Procurement compares 2–3 Founder-approved refiners (`status: "approved"`) in `INR/g` (IBJA benchmark, refining premium, assay/insured logistics fees, lead time).
3. **Budget & Cash Validation**: Finance verifies working capital and unit-cost impact.
4. **Founder Purchase Checkpoint (Gate 2)**: Draft `LOT-YYYYMMDD-xxx` (`source_channel: "refiner_direct"`, `status: "pending_founder"`) and submit `APR-xxx` (`category: "purchase"`).

## Path B — Scrap Gold Toll-Refining Intake (Aggregators & Customers)
1. **AML/KYC & Origin Intake**: Procurement verifies aggregator/customer KYC and source declaration (`aml_kyc_verified: true`) without storing raw Aadhaar/PAN files in Git.
2. **Melt & Fire-Assay Yield**: Approved assay lab / refiner melts scrap (`scrap_gross_weight_g`) and determines net pure 24K yield (`net_pure_gold_yield_g`) and `refinery_fee_inr`.
3. **Founder Settlement Checkpoint (Gate 2)**: Submit `LOT-YYYYMMDD-xxx` (`source_channel: "scrap_toll_refined"`) + yield sheet for `APR-xxx` purchase/settlement approval.

## Post-Approval Verification & Payment (Both Paths)
5. **QC Assay & Stock Entry**: Quality & Compliance logs XRF/fire-assay purity (`assay_verified: true`) and `recycled_origin_cert_ref` before marking the lot `verified_in_stock`.
6. **3-Way Match & Payment (Gate 3)**: Finance matches Approved PO/Settlement + QC Receipt + GST Tax Invoice and queues `APR-xxx` (`category: "payment"`) for Founder authorization and Zoho Books / Google Sheets sync.
