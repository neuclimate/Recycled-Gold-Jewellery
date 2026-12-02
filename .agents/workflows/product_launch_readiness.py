"""Antigravity run_workflow script: Product Launch Readiness (Gate 5)."""

sku = args["sku"]

check_schema = {
    "type": "object",
    "required": ["department", "ready", "findings", "blockers"],
    "properties": {
        "department": {"type": "string"},
        "ready": {"type": "boolean"},
        "findings": {"type": "string"},
        "blockers": {"type": "array", "items": {"type": "string"}},
    },
}

phase("Department Readiness Checks")
departments = [
    ("04-Quality-Compliance", "Verify TraceRecord (TRC-xxx), hallmark_code, and qc_verdict=='pass' in DATABASE/Inventory/inventory.json."),
    ("05-Marketing", "Verify launch copy, SEO metadata, and sustainability claims match COMPANY/Brand_Guidelines.md and verified certs."),
    ("06-Sales-Ecommerce", "Verify SKU listing readiness and pricing alignment in DATABASE/Products/skus.json and DEPARTMENTS/06-Sales-Ecommerce/."),
    ("08-Finance-Accounts", "Verify unit BOM margin, tax calculation, and proposed campaign budget impact in DEPARTMENTS/08-Finance-Accounts/."),
]

results = await parallel(
    departments,
    lambda item: agent(
        prompt=(
            f"Launch readiness audit for {sku} from {item[0]} perspective.\n"
            f"Instructions: {item[1]}\n"
            "Do not mutate files; inspect current records and return structured findings."
        ),
        schema=check_schema,
        role=f"{item[0]} Launch Check",
        model="flash",
    ),
)

for res in results:
    log(f"{res['department']}: ready={res['ready']} blockers={res['blockers']}")

phase("CEO Consolidation & Gate 5 Packet")
ceo_verdict = await agent(
    prompt=(
        f"As CEO / Chief Orchestrator Agent, review launch readiness results for {sku}:\n"
        f"{results}\n\n"
        "Consolidate blockers, confirm whether all pre-checks pass, and summarize the Gate 5 "
        "Human Founder / Director approval packet needed before go-live."
    ),
    schema={"type": "string"},
    role="CEO Launch Review",
)

log("CEO Launch Review complete")
print(ceo_verdict)
