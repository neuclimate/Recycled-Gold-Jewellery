"""Unit tests for Recycled Gold Jewellery India operations, toll-refining AML/KYC,
MTO monthly cap, lab-grown stone certs, QR/BIS HUID traceability, and pricing evaluation.
"""

from pathlib import Path
import tempfile
import unittest

from org_ops import (
    append_audit,
    evaluate_sku_pricing,
    generate_executive_report,
    save_json,
    validate_workspace,
)


def seed_minimal_workspace(root: Path) -> None:
    save_json(root / "DATABASE" / "Suppliers" / "suppliers.json", {"records": []})
    save_json(
        root / "DATABASE" / "Inventory" / "inventory.json",
        {"gold_lots": [], "production_batches": [], "trace_records": []},
    )
    save_json(root / "DATABASE" / "Products" / "skus.json", {"skus": []})
    save_json(root / "DATABASE" / "Orders" / "orders.json", {"orders": []})
    save_json(root / "DEPARTMENTS" / "09-Founder-Approvals" / "approvals.json", {"requests": []})
    save_json(root / "DEPARTMENTS" / "00-CEO-Orchestrator" / "delegations" / "task-locks.json", {"locks": {}})
    (root / "DATABASE" / "Audit_Trail").mkdir(parents=True, exist_ok=True)
    (root / "DATABASE" / "Audit_Trail" / "audit-log.jsonl").write_text("", encoding="utf-8")


class OrgOpsTests(unittest.TestCase):
    def test_empty_workspace_valid(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            seed_minimal_workspace(root)
            self.assertEqual(validate_workspace(root), [])

    def test_blocks_unapproved_supplier_and_scrap_without_aml(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            seed_minimal_workspace(root)
            save_json(
                root / "DEPARTMENTS" / "09-Founder-Approvals" / "approvals.json",
                {
                    "requests": [
                        {
                            "request_id": "APR-001",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "supplier",
                            "originating_agent": "procurement",
                            "ceo_reviewed": True,
                            "summary": "Approve scrap aggregator",
                            "status": "approved",
                        },
                        {
                            "request_id": "APR-002",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "purchase",
                            "originating_agent": "procurement",
                            "ceo_reviewed": True,
                            "summary": "Scrap intake lot",
                            "status": "approved",
                        },
                    ]
                },
            )
            save_json(
                root / "DATABASE" / "Suppliers" / "suppliers.json",
                {
                    "records": [
                        {
                            "supplier_id": "SUP-001",
                            "name": "Mumbai Scrap Exchange",
                            "category": "scrap_aggregator",
                            "location": "Mumbai",
                            "kyc_verified": True,
                            "certifications": [{"standard": "RJC CoC", "cert_number": "RJC-1", "verified": True}],
                            "status": "approved",
                            "founder_approval_ref": "APR-001",
                        },
                        {
                            "supplier_id": "SUP-002",
                            "name": "Unverified Vendor",
                            "category": "recycler",
                            "location": "Delhi",
                            "kyc_verified": False,
                            "certifications": [],
                            "status": "approved",
                            "founder_approval_ref": None,
                        },
                    ]
                },
            )
            save_json(
                root / "DATABASE" / "Inventory" / "inventory.json",
                {
                    "gold_lots": [
                        {
                            "lot_id": "LOT-20261203-001",
                            "supplier_id": "SUP-001",
                            "source_channel": "scrap_toll_refined",
                            "form": "scrap",
                            "declared_karat": "22K",
                            "gross_weight_g": 50.0,
                            "aml_kyc_verified": False,
                            "assay_purity_pct": 99.9,
                            "assay_method": "fire_assay",
                            "assay_verified": True,
                            "recycled_origin_cert_ref": "CERT-SCRAP-01",
                            "founder_approval_ref": "APR-002",
                            "status": "verified_in_stock",
                        }
                    ],
                    "production_batches": [],
                    "trace_records": [],
                },
            )
            errors = validate_workspace(root)
            self.assertTrue(any("aml_kyc_verified" in e for e in errors))
            self.assertTrue(any("net_pure_gold_yield_g" in e for e in errors))
            self.assertTrue(any("SUP-002" in e and "kyc_verified" in e for e in errors))

    def test_full_india_traceable_chain_with_mto_cap_and_stone_cert(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            seed_minimal_workspace(root)
            save_json(
                root / "DEPARTMENTS" / "09-Founder-Approvals" / "approvals.json",
                {
                    "requests": [
                        {
                            "request_id": "APR-001",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "supplier",
                            "originating_agent": "procurement",
                            "ceo_reviewed": True,
                            "summary": "Approve Refiner & Jaipur Goldsmith",
                            "status": "approved",
                        },
                        {
                            "request_id": "APR-002",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "purchase",
                            "originating_agent": "procurement",
                            "ceo_reviewed": True,
                            "summary": "Toll-refine 50g scrap lot",
                            "status": "approved",
                        },
                        {
                            "request_id": "APR-003",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "mto_monthly_cap",
                            "originating_agent": "manufacturing",
                            "ceo_reviewed": True,
                            "summary": "December MTO repeat batch cap 100g",
                            "mto_cap_limit_g": 100.0,
                            "mto_cap_limit_inr": 850000.0,
                            "cap_month": "2026-12",
                            "status": "approved",
                        },
                    ]
                },
            )
            save_json(
                root / "DATABASE" / "Suppliers" / "suppliers.json",
                {
                    "records": [
                        {
                            "supplier_id": "SUP-001",
                            "name": "Gujarat Recycled Refiners",
                            "category": "refiner",
                            "location": "Ahmedabad",
                            "kyc_verified": True,
                            "certifications": [{"standard": "RJC CoC", "cert_number": "RJC-IN-99", "verified": True}],
                            "status": "approved",
                            "founder_approval_ref": "APR-001",
                        },
                        {
                            "supplier_id": "SUP-002",
                            "name": "Jaipur Craft Goldsmiths",
                            "category": "goldsmith",
                            "location": "Jaipur",
                            "kyc_verified": True,
                            "certifications": [{"standard": "BIS Job-Work Reg", "cert_number": "BIS-JW-12", "verified": True}],
                            "status": "approved",
                            "founder_approval_ref": "APR-001",
                        },
                    ]
                },
            )
            save_json(
                root / "DATABASE" / "Products" / "skus.json",
                {
                    "skus": [
                        {
                            "sku": "SKU-18K-SOL-001",
                            "name": "18K Recycled Gold Lab-Grown Solitaire Ring",
                            "category": "ring",
                            "karatage": "18K",
                            "target_weight_g": 4.0,
                            "fulfillment_mode": "made_to_order",
                            "lead_time_days": 12,
                            "stone_specs": {"stone_type": "lab_grown_diamond", "carat_weight": 0.5, "cert_lab": "IGI"},
                            "estimated_unit_cost": 42000.0,
                            "pricing_model": "ibja_daily_formula",
                            "currency": "INR",
                            "status": "active_listing",
                        }
                    ]
                },
            )
            save_json(
                root / "DATABASE" / "Inventory" / "inventory.json",
                {
                    "gold_lots": [
                        {
                            "lot_id": "LOT-20261203-001",
                            "supplier_id": "SUP-001",
                            "source_channel": "scrap_toll_refined",
                            "form": "grain",
                            "declared_karat": "24K",
                            "gross_weight_g": 50.0,
                            "scrap_gross_weight_g": 58.0,
                            "net_pure_gold_yield_g": 50.0,
                            "aml_kyc_verified": True,
                            "assay_purity_pct": 99.9,
                            "assay_method": "fire_assay",
                            "assay_verified": True,
                            "recycled_origin_cert_ref": "CERT-REC-IN-001",
                            "currency": "INR",
                            "founder_approval_ref": "APR-002",
                            "status": "allocated",
                        }
                    ],
                    "production_batches": [
                        {
                            "batch_id": "BATCH-001",
                            "sku": "SKU-18K-SOL-001",
                            "quantity": 1,
                            "order_mode": "mto_standard",
                            "goldsmith_id": "SUP-002",
                            "lot_id": "LOT-20261203-001",
                            "gold_issued_g": 5.0,
                            "finished_weight_g": 4.0,
                            "recoverable_scrap_g": 0.85,
                            "wastage_g": 0.15,
                            "stage": "completed",
                            "mto_cap_ref": "APR-003",
                        }
                    ],
                    "trace_records": [
                        {
                            "trace_id": "TRC-001",
                            "supplier_id": "SUP-001",
                            "lot_id": "LOT-20261203-001",
                            "batch_id": "BATCH-001",
                            "sku": "SKU-18K-SOL-001",
                            "hallmark_standard": "BIS_HUID",
                            "hallmark_code": "A1B2C3",
                            "assay_purity_pct": 75.1,
                            "recycled_cert_ref": "CERT-REC-IN-001",
                            "stone_cert_ref": "IGI-LG-778899",
                            "qr_passport_url": "https://passport.recycledgold.in/TRC-001",
                            "physical_card_issued": True,
                            "qc_verdict": "pass",
                        }
                    ],
                },
            )
            save_json(
                root / "DATABASE" / "Orders" / "orders.json",
                {
                    "orders": [
                        {
                            "order_id": "ORD-001",
                            "channel": "online",
                            "order_date": "2026-12-03",
                            "items": [{"sku": "SKU-18K-SOL-001", "qty": 1, "unit_price": 62000.0, "trace_id": "TRC-001"}],
                            "total_amount": 62000.0,
                            "currency": "INR",
                            "payment_status": "paid",
                            "fulfillment_status": "delivered",
                        }
                    ]
                },
            )
            evt = append_audit(root, "ceo", "mto_cap_review", "batch", "BATCH-001", ceo_reviewed=True, founder_approval_ref="APR-003")
            self.assertEqual(evt["event_id"], "EVT-0001")
            self.assertEqual(validate_workspace(root), [])
            report = generate_executive_report(root)
            text = report.read_text(encoding="utf-8")
            self.assertIn("PASS", text)
            self.assertIn("INR 62,000.00", text)

    def test_pricing_evaluation_ibja_vs_buffered_msrp(self) -> None:
        res = evaluate_sku_pricing(
            gold_weight_g=4.0,
            karatage="18K",
            spot_24k_inr_per_g=8000.0,
            making_charge_inr=4000.0,
            stone_cost_inr=12000.0,
            unit_cost_inr=35000.0,
            buffer_pct=6.0,
            gst_pct=3.0,
        )
        # 4g * (8000 * 0.75) = 24000 + 4000 + 12000 = 40000 pre-GST; +3% = 41200
        self.assertEqual(res["ibja_daily_formula"]["pre_gst_inr"], 40000.0)
        self.assertEqual(res["ibja_daily_formula"]["retail_total_inr"], 41200.0)
        # Buffered: 24000 * 1.06 = 25440 + 4000 + 12000 = 41440; +3% = 42683.20
        self.assertEqual(res["buffered_fixed_msrp"]["pre_gst_inr"], 41440.0)
        self.assertEqual(res["buffered_fixed_msrp"]["retail_total_inr"], 42683.2)


if __name__ == "__main__":
    unittest.main()
