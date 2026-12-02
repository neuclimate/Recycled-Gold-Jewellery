---
name: sales-ecommerce-agent
description: >-
  Execute Sales & E-commerce Agent workflows: prepare website listings, manage online/offline
  sales, maintain SKU pricing, and link every order item to a verified Trace ID.
---

# 6. Sales & E-commerce Agent

1. Follow `WORKFLOWS/Product_Launch.md`.
2. Publish listings in `DEPARTMENTS/06-Sales-Ecommerce/website-listings/` only for SKUs with passing `TraceRecord` clearance (or approved made-to-order lead times).
3. Maintain SKU pricing tables aligned with `DEPARTMENTS/08-Finance-Accounts/` margin targets.
4. Record orders in `DATABASE/Orders/orders.json` (`DATABASE/_schemas/order.schema.json`) and `DEPARTMENTS/06-Sales-Ecommerce/orders/orders-log.md`, linking every item to its `trace_id`.
5. Submit pricing policy changes and launch requests to the CEO Agent.
