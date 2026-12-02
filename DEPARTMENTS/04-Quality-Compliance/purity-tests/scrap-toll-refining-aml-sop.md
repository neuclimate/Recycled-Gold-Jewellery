# Scrap Toll-Refining AML/KYC & Assay Intake SOP

**Owner**: `04-Quality-Compliance` & `01-Procurement`  
**Applicable Channel**: `source_channel: "scrap_toll_refined"`

## Mandatory 5-Step Intake Protocol
1. **AML / KYC Verification (Offline Vault Only)**:
   - Collect Government ID (PAN + Aadhaar / GSTIN for B2B scrap aggregators) and a signed **Source Ownership & Non-Stolen Goods Declaration**.
   - Store sensitive KYC copies only in your encrypted company compliance vault — **never commit PII or ID numbers to Git**. Record `aml_kyc_verified: true` in `DATABASE/Inventory/inventory.json` with a redacted internal reference.
2. **Pre-Melt Inspection & Gross Weight**:
   - Remove non-gold stones/springs/solder contaminants in customer/aggregator presence and record `scrap_gross_weight_g`.
3. **Melt & Fire-Assay / XRF Yield**:
   - Melt at an approved assay lab or refiner (`SUP-002` / `SUP-008`) to produce homogeneous bar/sample and measure net pure `24K` gold yield (`net_pure_gold_yield_g`) + `refinery_fee_inr`.
4. **Founder Gate 2 Settlement Approval (`APR-xxx`)**:
   - Queue exact yield settlement/toll-refining invoice in `DEPARTMENTS/09-Founder-Approvals/` before finalizing purchase/exchange credit.
5. **Alloy Conversion & Trace ID Creation**:
   - Convert pure `24K` output into verified `14K` / `18K` / `22K` casting grain (`LOT-YYYYMMDD-xxx`) ready for Kolkata goldsmith batch allocation.
