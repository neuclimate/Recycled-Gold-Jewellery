"""Antigravity run_workflow script: Executive Audit & Consolidated CEO Report."""

period = args.get("period", "current")

audit_schema = {
    "type": "object",
    "required": ["department", "status", "summary", "risks"],
    "properties": {
        "department": {"type": "string"},
        "status": {"type": "string", "enum": ["green", "amber", "red"]},
        "summary": {"type": "string"},
        "risks": {"type": "array", "items": {"type": "string"}},
    },
}

phase("Department Operational Audits")
scopes = [
    ("01-Procurement", "Inspect DATABASE/Suppliers/suppliers.json, gold_lots, and pending supplier/purchase quotes."),
    ("03-Manufacturing", "Inspect production_batches in DATABASE/Inventory/inventory.json for WIP delays or weight variances."),
    ("04-Quality-Compliance", "Inspect trace_records, assay verification coverage, and quarantined lots."),
    ("06-Sales-Ecommerce", "Inspect DATABASE/Orders/orders.json and ensure every order item has a valid trace_id."),
    ("08-Finance-Accounts", "Inspect budgets, pending payment approvals in DEPARTMENTS/09-Founder-Approvals/approvals.json, and revenue."),
]

dept_audits = await parallel(
    scopes,
    lambda s: agent(
        prompt=f"Period {period} audit for {s[0]}: {s[1]}",
        schema=audit_schema,
        role=f"{s[0]} Audit",
        model="flash",
    ),
)

for item in dept_audits:
    log(f"{item['department']} [{item['status']}]: {item['summary']}")

phase("CEO Validation & Consolidated Report")
summary = await agent(
    prompt=(
        f"As CEO / Chief Orchestrator Agent for period {period}, run "
        "`python DATABASE/_scripts/org_ops.py validate` and `python DATABASE/_scripts/org_ops.py report`, "
        f"review these department audits:\n{dept_audits}\n\n"
        "Return a concise executive summary highlighting approvals pending Founder decision and any risks."
    ),
    schema={"type": "string"},
    role="CEO Report Consolidator",
)

print(summary)
