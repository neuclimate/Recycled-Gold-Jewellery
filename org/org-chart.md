# Organizational Chart & Approval Matrix

## 1. Visual Hierarchy

1. **Top Layer — Executive Orchestration**
   - **CEO / Chief Orchestrator Agent** (`00-ceo-orchestrator/`)
   - Central manager: receives instructions, delegates tasks across departments, coordinates handoffs, and reviews outputs.

2. **Middle Layer — 8 Functional Agents**
   - **1. Procurement Agent** (`01-procurement/`)
   - **2. Product & Design Agent** (`02-product-design/`)
   - **3. Manufacturing Agent** (`03-manufacturing/`)
   - **4. Quality & Compliance Agent** (`04-quality-compliance/`)
   - **5. Marketing Agent** (`05-marketing/`)
   - **6. Sales & E-commerce Agent** (`06-sales-ecommerce/`)
   - **7. Customer Relations Agent** (`07-customer-relations/`)
   - **8. Finance & Accounts Agent** (`08-finance-accounts/`)

3. **Bottom Layer — Executive Governance & Final Sign-off**
   - **Human Founder / Director** (`09-founder-director/`)
   - Approves purchases, payments, suppliers, production, and major business decisions.

---

## 2. Standard End-to-End Value Chain Flow

```mermaid
sequenceDiagram
    participant F as Human Founder / Director
    participant CEO as CEO / Chief Orchestrator
    participant P as 1. Procurement
    participant D as 2. Product & Design
    participant M as 3. Manufacturing
    participant Q as 4. Quality & Compliance
    participant MK as 5. Marketing
    participant S as 6. Sales & E-commerce
    participant CR as 7. Customer Relations
    participant FIN as 8. Finance & Accounts

    F->>CEO: Strategic instruction / goal
    CEO->>P: Source recycled gold & compare quotes
    P-->>F: Supplier & purchase approval request
    F-->>P: Approved
    CEO->>D: Develop concepts, CAD briefs & costing
    D->>FIN: Margin & costing validation
    CEO->>M: Prepare goldsmith production plan
    M-->>F: Production release approval request
    F-->>M: Approved
    M->>Q: Submit finished pieces for purity & hallmarking
    Q->>S: Certified inventory + traceability record
    CEO->>MK: Launch branding & campaign assets
    S->>CR: Order fulfillment & post-purchase handoff
    P & M & S & CR->>FIN: Cost, valuation, revenue & margin reporting
    FIN-->>F: Payment approvals & financial reports
```

---

## 3. Human Founder / Director Approval Matrix

| Decision Category | Originating Agent(s) | Reviewed By | Final Approver |
| :--- | :--- | :--- | :--- |
| New recycler / supplier onboarding | 1. Procurement, 4. Quality & Compliance | CEO / Chief Orchestrator | **Human Founder / Director** |
| Gold & material purchase orders | 1. Procurement, 8. Finance & Accounts | CEO / Chief Orchestrator | **Human Founder / Director** |
| Vendor, goldsmith & ad payments | 8. Finance & Accounts | CEO / Chief Orchestrator | **Human Founder / Director** |
| Production batch release | 2. Product & Design, 3. Manufacturing | CEO / Chief Orchestrator | **Human Founder / Director** |
| Pricing policy, launch & major strategy | 5. Marketing, 6. Sales, 8. Finance | CEO / Chief Orchestrator | **Human Founder / Director** |
