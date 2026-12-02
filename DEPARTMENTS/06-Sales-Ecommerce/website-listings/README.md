# NeuClimate Storefront Listings (`storefront/`)

- **Brand & Domain**: `NeuClimate` (`https://neuclimate.com`)
- **Primary Hub**: Kolkata, India (`INR`, `3% GST`, `BIS HUID`, `10–14` day MTO SLA)
- **Routes**:
  - `/` — Editorial homepage + interactive `18K` & `22K` Made-to-Order catalog & IBJA vs. Buffered MSRP evaluator (`src/components/CatalogSection.tsx`)
  - `/passport` — Trace ID / BIS HUID lookup portal
  - `/passport/[traceId]` — Scannable QR Digital Passport wired to `DATABASE/Inventory/inventory.json` (plus preview mode `/passport/TRC-SAMPLE-001`)
