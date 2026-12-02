# Workflow: Product Launch, Omnichannel Sales & Clienteling

**Owners**: 5. Marketing Agent & 6. Sales & E-commerce Agent  
**Collaborators**: 4. Quality & Compliance, 7. Customer Relations, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gate**: Gate 5 (Launch & Pricing Policy) & Gate 3 (Ad Spend)

## Steps
1. **QC & Provenance Readiness**: Confirm finished capsule units (or MTO master sample + gold lot reserve) have `BIS_HUID`, lab-grown stone cert, and QR passport workflow ready.
2. **Pricing Evaluation (`INR` + `3% GST`)**:
   - Sales & Finance run `python DATABASE/_scripts/org_ops.py pricing-eval ...` to compare **Daily IBJA Formula Pricing** vs **Buffered Fixed MSRP** (`COMPANY/Business_Strategy.md`).
   - Confirm target gross margin after making charges, stone cost, payment gateway fees, and insured shipping.
3. **Storefront & Creative Prep (`Next.js` + `Canva`)**:
   - Sales prepares Next.js product metadata (karatage `14K`/`18K`/`22K`, MTO `10–14` day lead time or ready-to-ship badge, BIS HUID & QR passport guarantee).
   - Marketing creates zero-mining launch creatives in `Canva` (`canva_canva` MCP) and SEO/WhatsApp announcement copy.
4. **Founder Launch & Ad Budget Gate (Gate 5 & Gate 3)**: Submit pricing policy selection, launch pack, and paid ad budget to `DEPARTMENTS/09-Founder-Approvals/`.
5. **Order Fulfillment, Accounting Sync & WhatsApp Clienteling**:
   - Log online (Next.js) and offline (appointment showroom) orders in `DATABASE/Orders/orders.json`, linking every item to its `trace_id`.
   - Customer Relations handles sizing/provenance queries & post-sale care via **WhatsApp Business**.
   - Finance syncs `INR`/GST invoices to **Zoho Books / Google Sheets** and generates `REPORTS/Executive_Status_Report.md`.
