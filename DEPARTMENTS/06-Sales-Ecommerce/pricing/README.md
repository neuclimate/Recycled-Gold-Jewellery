# SKU Pricing & Evaluation Guide (`INR` / `3% GST`)

Sales (`06-Sales-Ecommerce`) and Finance (`08-Finance-Accounts`) evaluate two pricing models before requesting Founder Gate 5 approval:

1. **Primary — Daily IBJA Formula Pricing**:
   - `Pre-GST Price = (Gold Weight × Karat Rate from IBJA 24K) + Making Charge + Lab-Grown Stone Cost`
   - `Retail Price = Pre-GST Price × 1.03` (`3% GST`)
   - Protects gross margin automatically during gold price spikes.

2. **Comparative — Buffered Fixed MSRP (Weekly / Monthly Refresh)**:
   - `Pre-GST Price = (Gold Weight × Karat Rate × (1 + Volatility Buffer %)) + Making Charge + Lab-Grown Stone Cost`
   - `Retail Price = Pre-GST Price × 1.03` (`3% GST`)
   - Simplifies catalog/ad pricing stability at the cost of holding volatility buffer risk.

Run the side-by-side evaluator anytime:
```bash
python DATABASE/_scripts/org_ops.py pricing-eval --weight-g 4.0 --karat 18K --spot-24k-inr 8000 --making-inr 4000 --stone-inr 12000 --unit-cost-inr 35000 --buffer-pct 6.0
```
