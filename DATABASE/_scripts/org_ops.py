"""Operational validation, governance enforcement, audit trail, pricing evaluation,
and reporting CLI for the Recycled Gold Jewellery AI-operated organization.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from typing import Any

KARAT_PURITY = {
    "24K": 0.999,
    "22K": 0.916,
    "18K": 0.750,
    "14K": 0.585,
}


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


def evaluate_sku_pricing(
    gold_weight_g: float,
    karatage: str,
    spot_24k_inr_per_g: float,
    making_charge_inr: float,
    stone_cost_inr: float,
    unit_cost_inr: float,
    buffer_pct: float = 6.0,
    gst_pct: float = 3.0,
) -> dict[str, Any]:
    """Compare Daily IBJA Formula Pricing vs Buffered Fixed MSRP in INR (3% GST)."""
    purity = KARAT_PURITY.get(karatage)
    if purity is None:
        raise ValueError(f"Unsupported karatage '{karatage}'. Expected one of {sorted(KARAT_PURITY)}")

    karat_rate = spot_24k_inr_per_g * purity
    base_gold_value = gold_weight_g * karat_rate

    ibja_subtotal = base_gold_value + making_charge_inr + stone_cost_inr
    ibja_gst = ibja_subtotal * (gst_pct / 100.0)
    ibja_total = ibja_subtotal + ibja_gst
    ibja_margin_pct = ((ibja_subtotal - unit_cost_inr) / ibja_subtotal * 100.0) if ibja_subtotal > 0 else 0.0

    buffered_gold_value = base_gold_value * (1.0 + buffer_pct / 100.0)
    msrp_subtotal = buffered_gold_value + making_charge_inr + stone_cost_inr
    msrp_gst = msrp_subtotal * (gst_pct / 100.0)
    msrp_total = msrp_subtotal + msrp_gst
    msrp_margin_pct = ((msrp_subtotal - unit_cost_inr) / msrp_subtotal * 100.0) if msrp_subtotal > 0 else 0.0

    return {
        "karatage": karatage,
        "karat_rate_inr_per_g": round(karat_rate, 2),
        "ibja_daily_formula": {
            "pre_gst_inr": round(ibja_subtotal, 2),
            "gst_inr": round(ibja_gst, 2),
            "retail_total_inr": round(ibja_total, 2),
            "gross_margin_pct": round(ibja_margin_pct, 2),
        },
        "buffered_fixed_msrp": {
            "buffer_pct": buffer_pct,
            "pre_gst_inr": round(msrp_subtotal, 2),
            "gst_inr": round(msrp_gst, 2),
            "retail_total_inr": round(msrp_total, 2),
            "gross_margin_pct": round(msrp_margin_pct, 2),
        },
    }


def validate_workspace(root: Path) -> list[str]:
    """Validate cross-entity integrity, Founder gates, toll-refining AML/KYC,
    MTO monthly cap, gold conservation, and QR/HUID traceability.
    """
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

    def require_approved_ref(ref: str | None, context: str, allowed_categories: tuple[str, ...] | None = None) -> dict[str, Any] | None:
        if not ref:
            errors.append(f"{context}: missing approval reference")
            return None
        req = approvals_by_id.get(ref)
        if not req:
            errors.append(f"{context}: unknown approval reference '{ref}'")
            return None
        if req.get("status") != "approved":
            errors.append(f"{context}: approval reference '{ref}' is '{req.get('status')}', not 'approved'")
            return None
        if allowed_categories and req.get("category") not in allowed_categories:
            errors.append(
                f"{context}: approval '{ref}' has category '{req.get('category')}', expected {allowed_categories}"
            )
            return None
        return req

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
            require_approved_ref(sup.get("founder_approval_ref"), f"Supplier {sid}", ("supplier",))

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
            require_approved_ref(lot.get("founder_approval_ref"), f"GoldLot {lid}", ("purchase",))
        if lot.get("status") in ("verified_in_stock", "allocated"):
            if not lot.get("assay_verified") or lot.get("assay_purity_pct") is None:
                errors.append(f"GoldLot {lid}: in stock/allocated without verified assay")
            if not lot.get("recycled_origin_cert_ref"):
                errors.append(f"GoldLot {lid}: missing recycled_origin_cert_ref")
            if lot.get("source_channel") == "scrap_toll_refined":
                if not lot.get("aml_kyc_verified"):
                    errors.append(f"GoldLot {lid}: scrap_toll_refined requires aml_kyc_verified=True")
                if not lot.get("net_pure_gold_yield_g") or float(lot.get("net_pure_gold_yield_g", 0)) <= 0:
                    errors.append(f"GoldLot {lid}: scrap_toll_refined requires positive net_pure_gold_yield_g")

    skus_by_id = {s["sku"]: s for s in products_data.get("skus", []) if "sku" in s}

    cap_usage_g: dict[str, float] = {}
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

        order_mode = batch.get("order_mode", "mto_bespoke")
        if batch.get("stage") != "pending_founder":
            if order_mode == "mto_standard" and batch.get("mto_cap_ref") and not batch.get("founder_approval_ref"):
                cap_ref = batch["mto_cap_ref"]
                require_approved_ref(cap_ref, f"Batch {bid}", ("mto_monthly_cap",))
                cap_usage_g[cap_ref] = cap_usage_g.get(cap_ref, 0.0) + float(batch.get("gold_issued_g", 0))
            else:
                require_approved_ref(batch.get("founder_approval_ref"), f"Batch {bid}", ("production",))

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

    for cap_ref, used_g in cap_usage_g.items():
        cap_req = approvals_by_id.get(cap_ref)
        if cap_req and cap_req.get("mto_cap_limit_g") is not None:
            limit_g = float(cap_req["mto_cap_limit_g"])
            if used_g > limit_g + 1e-6:
                errors.append(f"MTO cap '{cap_ref}' exceeded: issued={used_g:.2f}g > limit={limit_g:.2f}g")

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
        sku_id = trace.get("sku")
        if sku_id not in skus_by_id:
            errors.append(f"Trace {tid}: unknown sku '{sku_id}'")
        if trace.get("qc_verdict") == "pass":
            if not trace.get("hallmark_code"):
                errors.append(f"Trace {tid}: qc_verdict='pass' requires hallmark_code")
            if not trace.get("qr_passport_url"):
                errors.append(f"Trace {tid}: qc_verdict='pass' requires qr_passport_url")
            if not trace.get("physical_card_issued"):
                errors.append(f"Trace {tid}: qc_verdict='pass' requires physical_card_issued=True")
            sku_obj = skus_by_id.get(sku_id, {})
            stone_type = sku_obj.get("stone_specs", {}).get("stone_type", "none")
            if stone_type != "none" and not trace.get("stone_cert_ref"):
                errors.append(f"Trace {tid}: SKU '{sku_id}' includes {stone_type} and requires stone_cert_ref")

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
        "# Executive Status Report — Recycled Gold Jewellery (India / INR)",
        "",
        f"- **Generated At**: `{utc_now()}`",
        f"- **System Integrity**: `{'PASS' if not validation_errors else f'FAIL ({len(validation_errors)} issues)'}`",
        "",
        "## Operational Snapshot",
        "",
        "| Metric | Count / Value |",
        "| :--- | :--- |",
        f"| Registered Suppliers | {len(suppliers)} ({sum(1 for s in suppliers if s.get('status') == 'approved')} approved) |",
        f"| Recycled Gold Lots | {len(lots)} ({sum(float(l.get('gross_weight_g', 0)) for l in lots):.2f} g gross) |",
        f"| Product SKUs | {len(skus)} |",
        f"| Production Batches | {len(batches)} |",
        f"| Verified Trace Records (BIS HUID + QR) | {len(traces)} ({sum(1 for t in traces if t.get('qc_verdict') == 'pass')} passed) |",
        f"| Sales Orders | {len(orders)} (Paid revenue: INR {total_revenue:,.2f}) |",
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

    price_p = sub.add_parser("pricing-eval", help="Compare Daily IBJA Formula vs Buffered Fixed MSRP in INR")
    price_p.add_argument("--weight-g", type=float, required=True)
    price_p.add_argument("--karat", choices=sorted(KARAT_PURITY), required=True)
    price_p.add_argument("--spot-24k-inr", type=float, required=True)
    price_p.add_argument("--making-inr", type=float, required=True)
    price_p.add_argument("--stone-inr", type=float, default=0.0)
    price_p.add_argument("--unit-cost-inr", type=float, required=True)
    price_p.add_argument("--buffer-pct", type=float, default=6.0)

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
    if args.command == "pricing-eval":
        res = evaluate_sku_pricing(
            gold_weight_g=args.weight_g,
            karatage=args.karat,
            spot_24k_inr_per_g=args.spot_24k_inr,
            making_charge_inr=args.making_inr,
            stone_cost_inr=args.stone_inr,
            unit_cost_inr=args.unit_cost_inr,
            buffer_pct=args.buffer_pct,
        )
        print(json.dumps(res, indent=2))
        return 0
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
