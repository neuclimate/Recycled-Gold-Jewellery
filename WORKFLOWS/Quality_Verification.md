# Workflow: Quality Verification, BIS HUID & QR Digital Passport

**Owner**: 4. Quality & Compliance Agent (`DEPARTMENTS/04-Quality-Compliance/`)  
**Reviewer**: CEO / Chief Orchestrator Agent

## Steps
1. **Incoming Lot & Scrap Assay**: Verify XRF / fire-assay purity (`assay_verified: true`), `recycled_origin_cert_ref`, and (for `scrap_toll_refined`) `aml_kyc_verified: true` + `net_pure_gold_yield_g`. Quarantine any failing lot immediately.
2. **Finished Piece & Stone Verification**:
   - Inspect finished pieces (`BATCH-xxx`) for weight, finish, stone setting, and non-destructive XRF purity matching `14K (585)`, `18K (750)`, or `22K (916)`.
   - For stone-set SKUs, verify the **lab-grown diamond/gemstone certificate** (`IGI` / `SGL` / `GIA`) and record `stone_cert_ref`.
3. **BIS HUID Hallmarking**: Submit passing pieces to an authorised BIS Assaying & Hallmarking Centre and log the 6-character alphanumeric `hallmark_code` (`hallmark_standard: "BIS_HUID"`).
4. **QR Digital Passport & Authenticity Card**:
   - Generate the scannable QR digital passport URL (`qr_passport_url`) linking `Trace ID`, `BIS HUID`, recycled-gold origin ref, and lab-grown stone cert.
   - Confirm the printed **physical authenticity card** is packed (`physical_card_issued: true`).
5. **CEO Review & Stock Release**: Create `TRC-xxx` in `DATABASE/Inventory/inventory.json`, validate via `org_ops.py validate`, and submit to the CEO Agent before clearing stock for `06-Sales-Ecommerce/`.
