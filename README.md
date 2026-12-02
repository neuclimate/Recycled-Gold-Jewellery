# Recycled Gold Jewellery — AI-Orchestrated Organizational Structure

This repository houses the organizational hierarchy, corporate policies, workflows, agent definitions, operational databases, and reporting structure for **Recycled Gold Jewellery**.

## Organizational Hierarchy

```mermaid
flowchart TD
    CEO["👑 CEO / Chief Orchestrator Agent<br/>Receives instructions, delegates tasks & reviews outputs"]

    CEO --> D1["1. Procurement Agent<br/>Find recyclers, compare gold prices,<br/>verify suppliers & purchase records"]
    CEO --> D2["2. Product & Design Agent<br/>Jewellery concepts, CAD briefs,<br/>product specifications & costing"]
    CEO --> D3["3. Manufacturing Agent<br/>Goldsmith coordination, production<br/>tracking & delivery timelines"]
    CEO --> D4["4. Quality & Compliance Agent<br/>Purity verification, hallmarking,<br/>certification & traceability"]
    CEO --> D5["5. Marketing Agent<br/>Branding, social media, SEO,<br/>advertising & campaigns"]
    CEO --> D6["6. Sales & E-commerce Agent<br/>Website listings, online/offline sales,<br/>pricing & order management"]
    CEO --> D7["7. Customer Relations Agent<br/>Enquiries, customer support,<br/>feedback & repeat purchases"]
    CEO --> D8["8. Finance & Accounts Agent<br/>Budgets, cash flow, inventory valuation,<br/>profit margins & reporting"]

    D1 & D2 & D3 & D4 & D5 & D6 & D7 & D8 --> FOUNDER["Human Founder / Director<br/>Approves purchases, payments, suppliers, production & major business decisions"]
```

## Core Repository Structure

| Path | Purpose |
| :--- | :--- |
| [`COMPANY/`](./COMPANY/Business_Strategy.md) | Corporate strategy ([Business_Strategy.md](./COMPANY/Business_Strategy.md)), [Company_Policies.md](./COMPANY/Company_Policies.md), and [Brand_Guidelines.md](./COMPANY/Brand_Guidelines.md) |
| [`DEPARTMENTS/`](./DEPARTMENTS/) | Functional department folders (`Procurement`, `Design`, `Manufacturing`, `Quality_Compliance`, `Marketing`, `Sales`, `Customer_Service`, `Finance`) |
| [`.agents/agents/`](./.agents/agents/) | Role definitions for the 8 specialized department agents |
| [`.agents/skills/`](./.agents/skills/) | Antigravity auto-discovered role skills (`SKILL.md`) for CEO and Departments `01`–`08` |
| [`WORKFLOWS/`](./WORKFLOWS/) | Standard operating procedures: [Supplier_Onboarding.md](./WORKFLOWS/Supplier_Onboarding.md), [Gold_Procurement.md](./WORKFLOWS/Gold_Procurement.md), [Jewellery_Production.md](./WORKFLOWS/Jewellery_Production.md), [Product_Launch.md](./WORKFLOWS/Product_Launch.md) |
| [`DATABASE/`](./DATABASE/) | Master operational data (`Suppliers`, `Inventory`, `Products`, `Orders`) |
| [`REPORTS/`](./REPORTS/) | Executive, financial, and operational reports |
| [`org/`](./org/org-chart.md) | Organizational chart and Human Founder / Director approval matrix |

## Numbered Command & Execution Workspaces

| Path | Role | Responsibility Summary |
| :--- | :--- | :--- |
| [`00-ceo-orchestrator/`](./00-ceo-orchestrator/CHARTER.md) | **CEO / Chief Orchestrator Agent** | Central manager — receives instructions, delegates tasks, reviews outputs |
| [`01-procurement/`](./01-procurement/CHARTER.md) | **1. Procurement Agent** | Recyclers, gold price comparison, supplier verification, purchase records |
| [`02-product-design/`](./02-product-design/CHARTER.md) | **2. Product & Design Agent** | Jewellery concepts, CAD briefs, product specifications, costing |
| [`03-manufacturing/`](./03-manufacturing/CHARTER.md) | **3. Manufacturing Agent** | Goldsmith coordination, production tracking, delivery timelines |
| [`04-quality-compliance/`](./04-quality-compliance/CHARTER.md) | **4. Quality & Compliance Agent** | Purity verification, hallmarking, certification, traceability |
| [`05-marketing/`](./05-marketing/CHARTER.md) | **5. Marketing Agent** | Branding, social media, SEO, advertising, campaigns |
| [`06-sales-ecommerce/`](./06-sales-ecommerce/CHARTER.md) | **6. Sales & E-commerce Agent** | Website listings, online/offline sales, pricing, order management |
| [`07-customer-relations/`](./07-customer-relations/CHARTER.md) | **7. Customer Relations Agent** | Enquiries, customer support, feedback, repeat purchases |
| [`08-finance-accounts/`](./08-finance-accounts/CHARTER.md) | **8. Finance & Accounts Agent** | Budgets, cash flow, inventory valuation, profit margins, reporting |
| [`09-founder-director/`](./09-founder-director/CHARTER.md) | **Human Founder / Director** | Final approval authority for purchases, payments, suppliers, production & major decisions |
