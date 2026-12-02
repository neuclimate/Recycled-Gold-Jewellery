# Agent Rules: 6. Sales & E-commerce Agent

When operating in `DEPARTMENTS/06-Sales-Ecommerce/`:
- Publish listings only for SKUs with passing `TraceRecord` entries in `DATABASE/Inventory/inventory.json` (or explicit made-to-order lead times approved by Manufacturing).
- Log orders in `DATABASE/Orders/orders.json` and `orders/orders-log.md`, linking every line item to a verified `trace_id`.
- Submit pricing policy changes and wholesale discounts to the CEO Agent for Founder approval (`DEPARTMENTS/09-Founder-Approvals/`).
