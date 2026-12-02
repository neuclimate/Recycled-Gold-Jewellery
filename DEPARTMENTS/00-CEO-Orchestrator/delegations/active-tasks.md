# Active Task Delegations

| Task ID | Instruction / Goal | Assigned Agent(s) | Dependencies | Status | Output Location |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SPRINT1-BRAND` | Define NeuClimate (`neuclimate.com`, Kolkata) golden + climate-friendly Brand Guidelines & Canva templates | `05-Marketing`, `02-Design-Product` | Brand inputs confirmed | `Completed` | `COMPANY/Brand_Guidelines.md`, `DEPARTMENTS/05-Marketing/branding/neuclimate-brand-kit.md` |
| `SPRINT1-STOREFRONT` | Scaffold Next.js storefront (`18K`/`22K` MTO catalog, IBJA `INR` + `3% GST` pricing preview, Kolkata showroom) | `06-Sales-Ecommerce` | `SPRINT1-BRAND` | `Completed` | `storefront/` |
| `SPRINT1-QR-PASSPORT` | Build `/passport` & `/passport/[traceId]` QR Digital Passport route wired to `DATABASE/Inventory/inventory.json` | `04-Quality-Compliance`, `06-Sales-Ecommerce` | `SPRINT1-STOREFRONT` | `Completed` | `storefront/src/app/passport/` |
