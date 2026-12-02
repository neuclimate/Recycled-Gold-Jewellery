"""Operational validation, governance enforcement, audit trail, and reporting CLI
for the Recycled Gold Jewellery AI-operated organization.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from typing import Any


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def save_json(path: Path, data: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)
        handle.write("\n")


def load_audit_events(audit_path: Path) -> list[dict[str, Any]]:
    if not audit_path.exists():
        return []
    events: list[dict[str, Any]] = []
    for line_no, raw in enumerate(audit_path.read_text(encoding="utf-8").splitlines(), start=1):
        stripped = raw.strip()
        if not stripped:
            continue
        try:
            events.append(json.loads(stripped))
        except json.JSONDecodeError as exc:
            raise ValueError(f"Malformed JSONL at audit-log.jsonl:{line_no}: {exc}") from exc
    return events


def validate_workspace(root: Path) -> list[str]:
    """Validate cross-entity integrity, Founder gates, gold reconciliation, and traceability."""
    errors: list[str] = []

    suppliers_data = load_json(root / "DATABASE" / "Suppliers" / "suppliers.json")
    inventory_data = load_json(root / "DATABASE" / "Inventory" / "inventory.json")
    products_data = load_json(root / "DATABASE" / "Products" / "skus.json")
    orders_data = load_json(root / "DATABASE" / "Orders" / "orders.json")
    approvals_data = load_json(root / "DEPARTMENTS" / "09-Founder-Approvals" / "approvals.json")
    locks_data = load_json(root / "DEPARTMENTS" / "00-CEO-Orchestrator" / "delegations" / "task-locks.json")

    try:
        audit_events = load_audit_events(root / "DATABASE" / "Audit_Trail" / "audit-log.jsonl")
    except ValueError as exc:
        errors.append(str(exc))
        audit_events = []

    approvals_by_id = {r["request_id"]: r for r in approvals_data.get("requests", []) if "request_id" in r}
    for req_id, req in approvals_by_id.items():
        if not re.match(r"^APR-[0-9]{3,}$", req_id):
            errors.append(f"Invalid approval request ID format: {req_id}")
        if req.get("status") == "approved" and not req.get("ceo_reviewed"):
            errors.append(f"Approval {req_id} marked approved without ceo_reviewed=True")

    def require_approved_ref(ref: str | None, context: str) -> None:
        if not ref:
            errors.append(f"{context}: missing founder_approval_ref")
            return
        req = approvals_by_id.get(ref)
        if not req:
            errors.append(f"{context}: unknown founder_approval_ref '{ref}'")
        elif req.get("status") != "approved":
            errors.append(f"{context}: founder_approval_ref '{ref}' is '{req.get('status')}', not 'approved'")

    suppliers_by_id: dict[str, dict[str, Any]] = {}
    for sup in suppliers_data.get("records", []):
        sid = sup.get("supplier_id", "<missing>")
        suppliers_by_id[sid] = sup
        if not re.match(r"^SUP-[0-9]{3,}$", sid):
            errors.append(f"Invalid supplier_id: {sid}")
        if sup.get("status") == "approved":
            if not sup.get("kyc_verified"):
                errors.append(f"Supplier {sid}: approved without kyc_verified=True")
            certs = sup.get("certifications", [])
            if not any(c.get("verified") is True for c in certs):
                errors.append(f"Supplier {sid}: approved without at least one verified certification")
            require_approved_ref(sup.get("founder_approval_ref"), f"Supplier {sid}")

    lots_by_id: dict[str, dict[str, Any]] = {}
    for lot in inventory_data.get("gold_lots", []):
        lid = lot.get("lot_id", "<missing>")
        lots_by_id[lid] = lot
        if not re.match(r"^LOT-[0-9]{8}-[0-9]{3,}$", lid):
            errors.append(f"Invalid lot_id: {lid}")
        sid = lot.get("supplier_id")
        if sid not in suppliers_by_id:
            errors.append(f"GoldLot {lid}: unknown supplier_id '{sid}'")
        elif lot.get("status") not in ("quoted", "pending_founder") and suppliers_by_id[sid].get("status") != "approved":
            errors.append(f"GoldLot {lid}: supplier '{sid}' is not approved")
        if lot.get("status") in ("purchased_unverified", "verified_in_stock", "allocated"):
            require_approved_ref(lot.get("founder_approval_ref"), f"GoldLot {lid}")
        if lot.get("status") in ("verified_in_stock", "allocated"):
            if not lot.get("assay_verified") or lot.get("assay_purity_pct") is None:
                errors.append(f"GoldLot {lid}: in stock/allocated without verified assay")
            if not lot.get("recycled_origin_cert_ref"):
                errors.append(f"GoldLot {lid}: missing recycled_origin_cert_ref")

    skus_by_id = {s["sku"]: s for s in products_data.get("skus", []) if "sku" in s}

    batches_by_id: dict[str, dict[str, Any]] = {}
    for batch in inventory_data.get("production_batches", []):
        bid = batch.get("batch_id", "<missing>")
        batches_by_id[bid] = batch
        if batch.get("sku") not in skus_by_id:
            errors.append(f"Batch {bid}: unknown sku '{batch.get('sku')}'")
        gs_id = batch.get("goldsmith_id")
        if gs_id not in suppliers_by_id or suppliers_by_id[gs_id].get("category") != "goldsmith":
            errors.append(f"Batch {bid}: invalid goldsmith_id '{gs_id}'")
        elif suppliers_by_id[gs_id].get("status") != "approved":
            errors.append(f"Batch {bid}: goldsmith '{gs_id}' is not approved")
        lid = batch.get("lot_id")
        if lid not in lots_by_id:
            errors.append(f"Batch {bid}: unknown lot_id '{lid}'")
        elif lots_by_id[lid].get("status") not in ("verified_in_stock", "allocated"):
            errors.append(f"Batch {bid}: lot '{lid}' is not verified_in_stock/allocated")
        if batch.get("stage") != "pending_founder":
            require_approved_ref(batch.get("founder_approval_ref"), f"Batch {bid}")
        if batch.get("stage") == "completed":
            issued = float(batch.get("gold_issued_g", 0))
            reconciled = (
                float(batch.get("finished_weight_g", 0))
                + float(batch.get("recoverable_scrap_g", 0))
                + float(batch.get("wastage_g", 0))
            )
            if abs(issued - reconciled) > 0.05:
                errors.append(
                    f"Batch {bid}: gold reconciliation mismatch (issued={issued:.3f}g, accounted={reconciled:.3f}g)"
                )

    traces_by_id: dict[str, dict[str, Any]] = {}
    for trace in inventory_data.get("trace_records", []):
        tid = trace.get("trace_id", "<missing>")
        traces_by_id[tid] = trace
        if trace.get("supplier_id") not in suppliers_by_id:
            errors.append(f"Trace {tid}: unknown supplier_id '{trace.get('supplier_id')}'")
        if trace.get("lot_id") not in lots_by_id:
            errors.append(f"Trace {tid}: unknown lot_id '{trace.get('lot_id')}'")
        if trace.get("batch_id") not in batches_by_id:
            errors.append(f"Trace {tid}: unknown batch_id '{trace.get('batch_id')}'")
        if trace.get("sku") not in skus_by_id:
            errors.append(f"Trace {tid}: unknown sku '{trace.get('sku')}'")
        if trace.get("qc_verdict") == "pass" and not trace.get("hallmark_code"):
            errors.append(f"Trace {tid}: qc_verdict='pass' requires hallmark_code")

    for order in orders_data.get("orders", []):
        oid = order.get("order_id", "<missing>")
        for item in order.get("items", []):
            tid = item.get("trace_id")
            if tid not in traces_by_id:
                errors.append(f"Order {oid}: unknown trace_id '{tid}'")
            elif traces_by_id[tid].get("qc_verdict") != "pass":
                errors.append(f"Order {oid}: trace_id '{tid}' qc_verdict is not 'pass'")

    for lock_key, lock_val in locks_data.get("locks", {}).items():
        if not lock_val.get("owner_agent"):
            errors.append(f"Task lock '{lock_key}' missing owner_agent")

    for idx, evt in enumerate(audit_events, start=1):
        for req_field in ("event_id", "timestamp", "actor_agent", "action", "entity_type", "entity_id"):
            if not evt.get(req_field):
                errors.append(f"Audit event #{idx} missing '{req_field}'")

    return errors


def append_audit(
    root: Path,
    actor_agent: str,
    action: str,
    entity_type: str,
    entity_id: str,
    ceo_reviewed: bool,
    founder_approval_ref: str | None = None,
    details: dict[str, Any] | None = None,
) -> dict[str, Any]:
    audit_path = root / "DATABASE" / "Audit_Trail" / "audit-log.jsonl"
    existing = load_audit_events(audit_path)
    event = {
        "event_id": f"EVT-{len(existing) + 1:04d}",
        "timestamp": utc_now(),
        "actor_agent": actor_agent,
        "action": action,
        "entity_type": entity_type,
        "entity_id": entity_id,
        "ceo_reviewed": ceo_reviewed,
        "founder_approval_ref": founder_approval_ref,
        "details": details or {},
    }
    audit_path.parent.mkdir(parents=True, exist_ok=True)
    with audit_path.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(event) + "\n")
    return event


def generate_executive_report(root: Path) -> Path:
    suppliers = load_json(root / "DATABASE" / "Suppliers" / "suppliers.json").get("records", [])
    inventory = load_json(root / "DATABASE" / "Inventory" / "inventory.json")
    skus = load_json(root / "DATABASE" / "Products" / "skus.json").get("skus", [])
    orders = load_json(root / "DATABASE" / "Orders" / "orders.json").get("orders", [])
    approvals = load_json(root / "DEPARTMENTS" / "09-Founder-Approvals" / "approvals.json").get("requests", [])
    events = load_audit_events(root / "DATABASE" / "Audit_Trail" / "audit-log.jsonl")
    validation_errors = validate_workspace(root)

    lots = inventory.get("gold_lots", [])
    batches = inventory.get("production_batches", [])
    traces = inventory.get("trace_records", [])
    pending_approvals = [a for a in approvals if a.get("status") == "pending"]
    total_revenue = sum(float(o.get("total_amount", 0)) for o in orders if o.get("payment_status") == "paid")

    report_path = root / "REPORTS" / "Executive_Status_Report.md"
    lines = [
        "# Executive Status Report — Recycled Gold Jewellery",
        "",
        f"- **Generated At**: `{utc_now()}`",
        f"- **System Integrity**: `{'PASS' if not validation_errors else f'FAIL ({len(validation_errors)} issues)'}`",
        "",
        "## Operational Snapshot",
        "",
        "| Metric | Count / Value |",
        "| :--- | :--- |",
        f"| Registered Suppliers | {len(suppliers)} ({sum(1 for s in suppliers if s.get('status') == 'approved')} approved) |",
        f"| Recycled Gold Lots | {len(lots)} ({sum(float(l.get('gross_weight_g', 0)) for l in lots):.2f} g total) |",
        f"| Product SKUs | {len(skus)} |",
        f"| Production Batches | {len(batches)} |",
        f"| Verified Trace Records | {len(traces)} ({sum(1 for t in traces if t.get('qc_verdict') == 'pass')} passed) |",
        f"| Sales Orders | {len(orders)} (Paid revenue: {total_revenue:,.2f}) |",
        f"| Pending Founder Approvals | {len(pending_approvals)} |",
        f"| Audit Trail Events | {len(events)} |",
        "",
    ]
    if validation_errors:
        lines.append("## Validation Issues")
        lines.append("")
        for err in validation_errors:
            lines.append(f"- {err}")
        lines.append("")

    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text("\n".join(lines), encoding="utf-8")
    return report_path


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Recycled Gold Jewellery Operations CLI")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[2])
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("validate", help="Validate DATABASE integrity, Founder gates, and traceability")
    sub.add_parser("report", help="Generate REPORTS/Executive_Status_Report.md")

    audit_p = sub.add_parser("audit", help="Append an event to DATABASE/Audit_Trail/audit-log.jsonl")
    audit_p.add_argument("--actor", required=True)
    audit_p.add_argument("--action", required=True)
    audit_p.add_argument("--entity-type", required=True)
    audit_p.add_argument("--entity-id", required=True)
    audit_p.add_argument("--ceo-reviewed", action="store_true")
    audit_p.add_argument("--approval-ref", default=None)

    args = parser.parse_args(argv)
    if args.command == "validate":
        errs = validate_workspace(args.root)
        if errs:
            for e in errs:
                print(f"ERROR: {e}", file=sys.stderr)
            return 1
        print("OK: All DATABASE records, Founder approval gates, and traceability links are valid.")
        return 0
    if args.command == "report":
        out = generate_executive_report(args.root)
        print(f"Generated {out}")
        return 0
    if args.command == "audit":
        evt = append_audit(
            args.root,
            actor_agent=args.actor,
            action=args.action,
            entity_type=args.entity_type,
            entity_id=args.entity_id,
            ceo_reviewed=args.ceo_reviewed,
            founder_approval_ref=args.approval_ref,
        )
        print(json.dumps(evt))
        return 0
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
