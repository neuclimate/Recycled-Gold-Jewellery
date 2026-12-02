# Workflow & Architecture: 14K, 18K & 22K Recycled Gold Procurement Channel

**Owners**: `01-Procurement` & `03-Manufacturing`  
**Verifier**: `04-Quality-Compliance`  
**Approval Gates**: Gate 1 (Supplier Selection), Gate 2 (Gold / Alloy Purchase), Gate 3 (INR Payment)

## Dual Procurement Architecture for Contractual Goldsmiths

Contractual Kolkata goldsmiths **never** mix alloys in-house. Every workshop receives **pre-alloyed, XRF-verified recycled gold casting grain** in exact karatage (`14K / 585`, `18K / 750`, or `22K / 916`) paired with a unique `LOT-YYYYMMDD-xxx` tag.

### Channel A — Direct Ready-to-Cast `14K` / `18K` / `22K` Recycled Grain
1. **Quote Comparison**: Procurement solicits quotes in `INR/g` (IBJA benchmark + alloying/grain premium + insured transit) from Founder-approved alloy/refining vendors (e.g., `Cascade Star India`, `Ransa Inc / Rana Alloys`, `Sapna Metals`, or `Bharat Ratnam Mega CFC` with recycled feedstock proof).
2. **Gate 2 Purchase Approval**: Draft `LOT-YYYYMMDD-xxx` (`source_channel: "refiner_direct"`, `form: "alloyed_casting_grain"`) and submit `APR-xxx` before ordering.
3. **Incoming Assay Verification**: Quality & Compliance logs XRF verification (`58.5%` / `75.0%` / `91.6%` ± BIS tolerance) and `recycled_origin_cert_ref` before releasing to stock.

### Channel B — `24K` Recycled Bullion / Toll-Refined Scrap → Pre-Alloyed `14K` / `18K` / `22K`
1. **24K Feedstock Intake**:
   - *Direct Refiners*: Purchase `995`/`999` recycled gold grain/bars from approved refiners (`MMTC-PAMP`, `Sovereign Metals`, `Gujarat Gold Centre`, `Augmont`).
   - *Toll-Refined Scrap*: Intake customer old gold or aggregator scrap under `DEPARTMENTS/04-Quality-Compliance/purity-tests/scrap-toll-refining-aml-sop.md` (`aml_kyc_verified: true`, melt + fire-assay net yield).
2. **Controlled Master-Alloying Conversion**:
   - Convert pure `24K` feedstock + certified master alloy (Yellow, Rose, or White gold) at an authorised refining/alloying partner (`14K = 58.5% Au`, `18K = 75.0% Au`, `22K = 91.6% Au`).
   - Re-tag the alloyed output lot (`LOT-YYYYMMDD-xxx`) and log XRF purity confirmation before issuing to Kolkata goldsmiths.

### Channel Handoff to Contractual Goldsmiths
- Every job-work batch (`BATCH-xxx`, approved under Gate 4) receives exact pre-alloyed grain (`gold_issued_g`), tracked against finished jewellery weight + returned sprues/filings (`recoverable_scrap_g`) + approved wastage (`<= 2.5%–3.5%` max).
- Returned `14K`/`18K`/`22K` sprues and clean scrap are segregated **strictly by karat and alloy color** (`18K-Y`, `18K-R`, `22K-Y`, `14K-Y`) for re-melting or toll-refining back into `24K`.
