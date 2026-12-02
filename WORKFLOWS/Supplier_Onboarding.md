# Workflow: Supplier Onboarding

**Owner**: 1. Procurement Agent (`DEPARTMENTS/01-Procurement/`)  
**Verifier**: 4. Quality & Compliance Agent (`DEPARTMENTS/04-Quality-Compliance/`)  
**Reviewer**: CEO / Chief Orchestrator Agent  
**Approval Gate**: Gate 1 — Supplier Selection (`DEPARTMENTS/09-Founder-Approvals/`)

## Steps
1. **Task Lock & Discovery**: CEO Agent registers the prospective supplier in `task-locks.json` and delegates discovery to Procurement. Procurement creates a `prospective` record (`SUP-xxx`) conforming to `DATABASE/_schemas/supplier.schema.json`.
2. **KYC & Credential Collection**: Procurement gathers business registration, tax/KYC, assay capability, and recycled-gold origin certificates (e.g., RJC Chain-of-Custody, SCS-007, LBMA).
3. **Compliance Verification**: Quality & Compliance independently verifies certificate validity and chain-of-custody controls (`verified: true` only after documentary check).
4. **CEO Review**: CEO Agent reviews the complete dossier and verifies no duplicate supplier entry exists.
5. **Founder Approval Checkpoint (Gate 1)**: CEO packages `APR-xxx` (`category: "supplier"`) into `DEPARTMENTS/09-Founder-Approvals/`. Only after Founder sign-off may `status` transition to `"approved"` and `org_ops.py audit` record the onboarding.
