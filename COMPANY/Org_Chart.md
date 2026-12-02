# Organizational Chart & Approval Matrix

## 1. Visual Hierarchy

```mermaid
flowchart TD
    FOUNDER["Human Founder / Director<br/>Approves suppliers, purchases, payments, production & launches"]
    CEO["CEO / Chief Orchestrator Agent<br/>Task routing, anti-duplication lock, output QA & reporting"]

    FOUNDER <-->|"Goals & Approval Checkpoints"| CEO

    CEO --> D1["1. Procurement (01-Procurement)"]
    CEO --> D2["2. Design & Product (02-Design-Product)"]
    CEO --> D3["3. Manufacturing (03-Manufacturing)"]
    CEO --> D4["4. Quality & Compliance (04-Quality-Compliance)"]
    CEO --> D5["5. Marketing (05-Marketing)"]
    CEO --> D6["6. Sales & E-commerce (06-Sales-Ecommerce)"]
    CEO --> D7["7. Customer Relations (07-Customer-Relations)"]
    CEO --> D8["8. Finance & Accounts (08-Finance-Accounts)"]
```

## 2. Human Founder / Director Approval Checkpoints

| Checkpoint | Category | Originating Agent(s) | Pre-Check Gate | Final Approver |
| :--- | :--- | :--- | :--- | :--- |
| **Gate 1** | Supplier selection | `01-Procurement`, `04-Quality-Compliance` | CEO review + KYC/Cert check | **Human Founder / Director** |
| **Gate 2** | Gold & material purchases | `01-Procurement`, `08-Finance-Accounts` | CEO review + multi-quote + budget check | **Human Founder / Director** |
| **Gate 3** | Financial transactions | `08-Finance-Accounts` | CEO review + 3-way match (PO + QC + Invoice) | **Human Founder / Director** |
| **Gate 4** | Production batch release | `02-Design-Product`, `03-Manufacturing` | CEO review + BOM/margin + approved goldsmith | **Human Founder / Director** |
| **Gate 5** | Product launches & pricing | `05-Marketing`, `06-Sales-Ecommerce`, `08-Finance-Accounts` | CEO review + QC/Hallmark clearance | **Human Founder / Director** |
