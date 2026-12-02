# Company Policies — Recycled Gold Jewellery

## 1. Governance & Human Founder Approval Checkpoints
No agent may execute or finalize the following without an approved `APR-xxx` entry in `DEPARTMENTS/09-Founder-Approvals/approvals.json` and `pending-approvals.md`:
- **Gate 1 — Supplier Selection**: Onboarding, contracting, or disqualifying refiners, scrap aggregators, assay labs, stone vendors, or goldsmiths.
- **Gate 2 — Gold & Material Purchases**: Direct 24K recycled gold POs, toll-refining scrap intake settlements, lab-grown stones, packaging, and vendor contracts.
- **Gate 3 — Financial Transactions**: Outbound bank transfers (`INR`), supplier/refiner settlements, goldsmith payouts, ad spend, and out-of-policy refunds.
- **Gate 4 — Production Release (Two-Tier Control)**:
  - *Strict Individual Approval*: Required for every new SKU batch, bespoke/custom order, capsule stock batch, or any batch exceeding standard wastage.
  - *Pre-Approved Monthly MTO Cap*: Standard repeat made-to-order batches (pre-approved SKU + approved goldsmith + verified gold lot) may release under an active Founder-approved monthly gold/making-charge cap (`APR-xxx`), reported in a daily consolidated Founder review.
- **Gate 5 — Product Launches & Pricing Policy**: Collection launches, switching between IBJA daily formula pricing and buffered fixed MSRP, wholesale discounts, and legal/compliance filings.

## 2. Recycled Gold, Scrap Toll-Refining & Lab-Grown Stone Compliance
- **Zero Assumptions**: Never assume gold purity, supplier authenticity, recycled origin, or lab-grown stone certification without verified documentary proof (`DATABASE/`).
- **Scrap Intake AML/KYC**: Every toll-refined scrap gold lot (`source_channel: "scrap_toll_refined"`) requires `aml_kyc_verified: true`, melt/assay yield documentation (`net_pure_gold_yield_g`), and refinery conversion proof before entering `verified_in_stock`.
- **Gold Conservation**: Every completed batch must satisfy `gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g` (±0.05 g).
- **BIS HUID & QR Provenance**: No finished piece may be listed or fulfilled without `BIS_HUID` hallmarking (`14K/585`, `18K/750`, `22K/916`), lab-grown stone cert (if stone-set), physical authenticity card, and scannable QR digital passport (`qr_passport_url`).

## 3. Anti-Duplication, Data & Tax Controls
- Store all master records in `DATABASE/` (`INR` currency, `3% GST` tax structure) and lock active work in `DEPARTMENTS/00-CEO-Orchestrator/delegations/task-locks.json`.
- Require 3-way invoice matching (Approved PO/Batch + QC Assay/Receipt + GST Tax Invoice) before queueing any Gate 3 payment.
- Never commit customer PII, Aadhaar/PAN KYC documents, or payment credentials to Git; store only redacted verification booleans and secure vault references.
