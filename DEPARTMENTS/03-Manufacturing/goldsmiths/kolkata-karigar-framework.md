# Kolkata 3-Partner Contractual Goldsmith Framework

**Owner**: `03-Manufacturing`  
**Hub**: Kolkata (`Bowbazar`, `Ankurhati Gems & Jewellery Park (Domjur)`, `Maniktala`)  
**Fulfillment Target**: Made-to-Order (`10–14` day delivery SLA)

## 1. Three Specialized Partner Roles
1. **Partner A — CAD / 3D Wax & Vacuum Casting Unit** (`SUP-010`)
   - *Candidates to audit*: Bowbazar units (e.g., Golden Roller Casting Co., Bhowmick Casting Centre) and Ankurhati/Domjur Gems & Jewellery Park units.
   - *Scope*: CAM wax printing, tree casting in pre-alloyed `14K` / `18K` / `22K` recycled grain, and 100% sprue/button return.
   - *Max Casting Loss Tolerance*: `<= 0.25%` (`18K`/`22K`) and `<= 0.35%` (`14K`).
2. **Partner B — 22K Bengal Karigari Handcraft Workshop** (`SUP-011`)
   - *Scope*: Hand-fabricated `22K` bracelets/bangles/jhumkas/signets, filing, granulation, and mirror/matte polishing.
   - *Max Combined Wastage Tolerance*: `<= 2.5%–3.0%` net (with all bench dust/filings collected as `recoverable_scrap_g`).
3. **Partner C — Lab-Grown Diamond Setting & Finishing Bench** (`SUP-012`)
   - *Scope*: Secure prong/bezel setting for `IGI`/`SGL` lab-grown solitaires and melee, rhodium/final finishing, and zero stone breakage liability.
   - *Max Setting + Polish Wastage Tolerance*: `<= 2.5%–3.5%`.

## 2. Mandatory Job-Work Contract Clauses
- **Pre-Alloyed Issue Only**: Goldsmiths receive assayed `14K/585`, `18K/750`, or `22K/916` recycled grain (`LOT-xxx`); no workshop may dilute or alter alloy purity.
- **Weight Conservation Formula**: Every completed batch must satisfy `gold_issued_g == finished_weight_g + recoverable_scrap_g + wastage_g` (±0.05 g) verified by `org_ops.py validate`.
- **Segregated Scrap Return**: Unused runners, sprues, and filings are weighed back into segregated karat bins (`14K-Y`, `18K-Y`, `18K-R`, `22K-Y`).
- **7–10 Day Bench Turnaround**: Leaves 3–4 days inside the `10–14` day MTO customer SLA for XRF check + BIS HUID hallmarking + QR Passport packing.
- **GST Compliance**: Job-work invoices issued with SAC code (`9988` jewellery job-work GST rules) for 3-way Finance matching.
