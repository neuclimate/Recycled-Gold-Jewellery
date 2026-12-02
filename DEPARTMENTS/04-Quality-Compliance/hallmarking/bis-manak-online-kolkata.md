# BIS Jeweller Registration (`Manak Online`) & Kolkata HUID Guide

**Owner**: `04-Quality-Compliance`  
**Status**: Ready for Founder Submission (Entity & GSTIN active)

## 1. BIS Jeweller Registration Checklist
- **Portal**: [manakonline.in](https://www.manakonline.in) / National Single Window System (NSWS)
- **Government Registration Fee**: **₹0 (Free)** · **Validity**: Lifetime (subject to ongoing BIS Act compliance)
- **Required Documents**:
  1. Company GST Registration Certificate (West Bengal / Kolkata address)
  2. Certificate of Incorporation / Partnership Deed / Proprietorship Trade License
  3. Director / Authorised Signatory PAN & Aadhaar
  4. Kolkata Business / Salon Premise Proof (Electricity Bill / Lease Agreement / Property Tax Receipt)
  5. Udyam / MSME Registration Certificate (if registered)

## 2. Authorised BIS Assaying & Hallmarking Centres (AHCs) — Kolkata & Howrah
*(Verify active BIS recognition status on `manakonline.in` before first submission)*
- **Bombay Assay Company (Kolkata Hub)** — Gems & Jewellery Park, Ankurhati, Domjur, Howrah
- **Kalika Hallmarking & Assay Centre** — Burrabazar, Kolkata (rapid XRF & same-day HUID)
- **Ace Hallmarking Services Pvt. Ltd.** — P-24A, Nanigopal Roy Chowdhury Ave, Kolkata – 700014
- **Sidhi Vinayak Hallmarking Centre** — 6, Hanspukur First Lane, Kolkata – 700007
- **Ganpati Hallmarking Pvt. Ltd.** — 38, Burtolla Street, Kolkata – 700007
- **J.J. Hallmarking Centre** — Savitri Tower, Dr. M.L. King Sarani, Kolkata – 700017

## 3. HUID & Purity Rules
- **Grades Supported**: `14K585`, `18K750`, `22K916`
- **Standard AHC Fee**: **₹75 per gold article** (+ applicable GST; minimum batch fee may apply for single pieces — batch MTO deliveries twice weekly to optimize cost).
- **Mandatory Trace Link**: Record every 6-character alphanumeric `BIS_HUID` code into `DATABASE/Inventory/inventory.json` (`trace_records[].hallmark_code`) alongside `qr_passport_url`.
