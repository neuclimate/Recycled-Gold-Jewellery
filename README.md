# Recycled Gold Jewellery — AI-Orchestrated Company

An AI-operated fine jewellery organization built around **100% verified recycled gold**, **professional goldsmith manufacturing**, **strict chain-of-custody traceability**, and **Founder-gated financial and operational approvals**.

## Organizational Hierarchy

```mermaid
flowchart TD
    FOUNDER["Human Founder / Director<br/>Approves suppliers, purchases, payments, production & launches"]
    CEO["CEO / Chief Orchestrator Agent<br/>Task routing, anti-duplication lock, output QA & reporting"]

    FOUNDER <-->|"Instructions & Approval Gates"| CEO

    CEO --> D1["1. Procurement"]
    CEO --> D2["2. Design & Product"]
    CEO --> D3["3. Manufacturing"]
    CEO --> D4["4. Quality & Compliance"]
    CEO --> D5["5. Marketing"]
    CEO --> D6["6. Sales & E-commerce"]
    CEO --> D7["7. Customer Relations"]
    CEO --> D8["8. Finance & Accounts"]
```

## Canonical Repository Architecture

| Layer | Path | Purpose |
| :--- | :--- | :--- |
| **Root Governance** | [AGENTS.md](./AGENTS.md) | Company-wide command rules, Founder checkpoints & anti-duplication protocol |
| **Corporate Docs** | [`COMPANY/`](./COMPANY/Business_Strategy.md) | [Business Strategy](./COMPANY/Business_Strategy.md), [Company Policies](./COMPANY/Company_Policies.md), [Brand Guidelines](./COMPANY/Brand_Guidelines.md), [Org Chart](./COMPANY/Org_Chart.md) |
| **Departments** | [`DEPARTMENTS/`](./DEPARTMENTS/) | Canonical workspaces `00-CEO-Orchestrator` through `09-Founder-Approvals` |
| **Agent Specs & Skills** | [`.agents/`](./.agents/) | Role definitions ([`.agents/agents/`](./.agents/agents/)), skills ([`.agents/skills/`](./.agents/skills/)), and `run_workflow` scripts ([`.agents/workflows/`](./.agents/workflows/)) |
| **SOP Workflows** | [`WORKFLOWS/`](./WORKFLOWS/) | [Supplier Onboarding](./WORKFLOWS/Supplier_Onboarding.md), [Gold Procurement](./WORKFLOWS/Gold_Procurement.md), [Product Design](./WORKFLOWS/Product_Design.md), [Jewellery Production](./WORKFLOWS/Jewellery_Production.md), [Quality Verification](./WORKFLOWS/Quality_Verification.md), [Product Launch](./WORKFLOWS/Product_Launch.md) |
| **System of Record** | [`DATABASE/`](./DATABASE/) | JSON/JSONL records, [JSON Schemas](./DATABASE/_schemas/), [Audit Trail](./DATABASE/Audit_Trail/audit-log.jsonl), and [`org_ops.py`](./DATABASE/_scripts/org_ops.py) validator |
| **Executive Reports** | [`REPORTS/`](./REPORTS/) | Consolidated CEO, financial, inventory & traceability reports |

## Quick Verification Commands

```bash
# Validate all DATABASE records, Founder approval gates, gold reconciliation, and traceability
python DATABASE/_scripts/org_ops.py validate

# Generate the consolidated executive status report
python DATABASE/_scripts/org_ops.py report

# Run governance & traceability unit tests
python -m unittest discover -s DATABASE/_scripts -p "test_*.py" -v
```
