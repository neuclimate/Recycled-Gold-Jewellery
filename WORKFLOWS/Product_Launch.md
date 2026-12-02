# Workflow: Product Launch, Sales & Customer Relations

**Owners**: 5. Marketing Agent & 6. Sales & E-commerce Agent  
**Collaborators**: 4. Quality & Compliance, 7. Customer Relations, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gate**: Gate 5 (Product Launch & Pricing) & Gate 3 (Ad Spend)

## Steps
1. **Readiness Check**: Confirm finished units have passing `TraceRecord` (`TRC-xxx`) and verified hallmarking in `DATABASE/Inventory/inventory.json`.
2. **Pricing & Margin Check**: Sales & Finance finalize retail pricing, taxes, and channel margins; Marketing prepares listing copy, SEO metadata, and `canva_canva` creatives aligned with `COMPANY/Brand_Guidelines.md`.
3. **Founder Launch Checkpoint (Gate 5)**: CEO reviews launch readiness and submits `APR-xxx` (`category: "launch_or_policy"`) for launch, pricing policy, and paid ad budgets.
4. **Omnichannel Publishing & Order Fulfillment**: Sales activates listings and logs online/offline orders in `DATABASE/Orders/orders.json`, attaching the exact `trace_id` to every line item.
5. **Post-Sale Care & Reporting**: Customer Relations handles enquiries, care guides, resizes, and feedback (`07-Customer-Relations/`), routing any out-of-policy refund to Finance + Founder. Finance consolidates revenue, COGS, and margins into `REPORTS/`.
