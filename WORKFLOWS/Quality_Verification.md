# Workflow: Quality Verification, Hallmarking & Traceability

**Owner**: 4. Quality & Compliance Agent (`DEPARTMENTS/04-Quality-Compliance/`)  
**Reviewer**: CEO / Chief Orchestrator Agent

## Steps
1. **Incoming Gold Lot Verification**: Perform XRF or fire-assay testing on every newly procured gold lot (`LOT-YYYYMMDD-xxx`) and verify recycled-origin documentation. Any lot failing purity tolerance is marked `quarantined` and escalated immediately to the CEO Agent.
2. **Finished Batch Inspection**: Inspect manufactured pieces (`BATCH-xxx`) for weight accuracy, craftsmanship, finish, stone security, and non-destructive XRF purity confirmation.
3. **Statutory Hallmarking**: Submit passing pieces for regional hallmarking (`BIS_HUID`, `UK_ASSAY`, `EU_COMMON`, or `CUSTOM`) and record the unique `hallmark_code`.
4. **Traceability Record Issuance**: Create a `TraceRecord` (`TRC-xxx`) conforming to `DATABASE/_schemas/trace-record.schema.json` linking `supplier_id` -> `lot_id` -> `batch_id` -> `sku` -> `hallmark_code` -> `recycled_cert_ref`.
5. **CEO Review & Stock Release**: Submit QC dossier to CEO Agent. Only pieces with `qc_verdict: "pass"` and a valid `hallmark_code` may be promoted to sellable inventory (`06-Sales-Ecommerce/`).
