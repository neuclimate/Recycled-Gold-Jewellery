# Workflow: Product Design & Costing

**Owner**: 2. Design & Product Agent (`DEPARTMENTS/02-Design-Product/`)  
**Collaborators**: 3. Manufacturing, 8. Finance & Accounts  
**Reviewer**: CEO / Chief Orchestrator Agent

## Steps
1. **Concept & Market Brief**: Design drafts collection concepts and target customer specs in `DEPARTMENTS/02-Design-Product/concepts/` aligned with `COMPANY/Brand_Guidelines.md`.
2. **CAD Brief & Master SKU Spec**: Design creates a CAD brief (dimensions, ring sizes, stone seats, target weight, karatage, wastage allowance) and registers a draft `SKU-xxx` conforming to `DATABASE/_schemas/product-sku.schema.json`.
3. **Manufacturability Check**: Manufacturing reviews casting/setting feasibility and confirms expected wastage tolerances with approved goldsmiths.
4. **BOM & Margin Audit**: Finance & Accounts validates the unit BOM (recycled gold, wastage, stones, making charges, hallmarking, packaging) and confirms target gross margin.
5. **CEO Review & Promotion**: CEO Agent reviews the CAD + BOM + Margin package and promotes SKU status to `"costed"`, ready to queue for Production Release.
