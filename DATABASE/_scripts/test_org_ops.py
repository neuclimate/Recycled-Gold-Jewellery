"""Unit tests for Recycled Gold Jewellery validation, Founder gates, and traceability."""

import json
from pathlib import Path
import tempfile
import unittest

from org_ops import append_audit, generate_executive_report, save_json, validate_workspace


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

    def test_blocks_unapproved_supplier_and_unreconciled_batch(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            seed_minimal_workspace(root)
            save_json(
                root / "DATABASE" / "Suppliers" / "suppliers.json",
                {
                    "records": [
                        {
                            "supplier_id": "SUP-001",
                            "name": "EcoRefine Ltd",
                            "category": "recycler",
                            "location": "Mumbai",
                            "kyc_verified": False,
                            "certifications": [],
                            "status": "approved",
                            "founder_approval_ref": None,
                        }
                    ]
                },
            )
            errors = validate_workspace(root)
            self.assertTrue(any("kyc_verified" in e for e in errors))
            self.assertTrue(any("founder_approval_ref" in e for e in errors))

    def test_full_traceable_chain_and_report(self) -> None:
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
                            "summary": "Approve EcoRefine & Goldsmith Studio",
                            "status": "approved",
                        },
                        {
                            "request_id": "APR-002",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "purchase",
                            "originating_agent": "procurement",
                            "ceo_reviewed": True,
                            "summary": "Purchase 100g 24K recycled grain",
                            "status": "approved",
                        },
                        {
                            "request_id": "APR-003",
                            "created_at": "2026-12-03T00:00:00Z",
                            "category": "production",
                            "originating_agent": "manufacturing",
                            "ceo_reviewed": True,
                            "summary": "Release BATCH-001",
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
                            "name": "EcoRefine Ltd",
                            "category": "recycler",
                            "location": "Mumbai",
                            "kyc_verified": True,
                            "certifications": [{"standard": "RJC CoC", "cert_number": "RJC-99", "verified": True}],
                            "status": "approved",
                            "founder_approval_ref": "APR-001",
                        },
                        {
                            "supplier_id": "SUP-002",
                            "name": "Atelier Goldsmith",
                            "category": "goldsmith",
                            "location": "Jaipur",
                            "kyc_verified": True,
                            "certifications": [{"standard": "Trade Reg", "cert_number": "TR-12", "verified": True}],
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
                            "sku": "SKU-RING-001",
                            "name": "Solitaire Recycled Band",
                            "category": "ring",
                            "karatage": "18K",
                            "target_weight_g": 5.0,
                            "estimated_unit_cost": 450.0,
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
                            "form": "grain",
                            "declared_karat": "24K",
                            "gross_weight_g": 100.0,
                            "assay_purity_pct": 99.9,
                            "assay_method": "fire_assay",
                            "assay_verified": True,
                            "recycled_origin_cert_ref": "CERT-REC-001",
                            "founder_approval_ref": "APR-002",
                            "status": "allocated",
                        }
                    ],
                    "production_batches": [
                        {
                            "batch_id": "BATCH-001",
                            "sku": "SKU-RING-001",
                            "quantity": 2,
                            "goldsmith_id": "SUP-002",
                            "lot_id": "LOT-20261203-001",
                            "gold_issued_g": 12.0,
                            "finished_weight_g": 10.0,
                            "recoverable_scrap_g": 1.8,
                            "wastage_g": 0.2,
                            "stage": "completed",
                            "founder_approval_ref": "APR-003",
                        }
                    ],
                    "trace_records": [
                        {
                            "trace_id": "TRC-001",
                            "supplier_id": "SUP-001",
                            "lot_id": "LOT-20261203-001",
                            "batch_id": "BATCH-001",
                            "sku": "SKU-RING-001",
                            "hallmark_standard": "BIS_HUID",
                            "hallmark_code": "HUID123456",
                            "assay_purity_pct": 75.2,
                            "recycled_cert_ref": "CERT-REC-001",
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
                            "items": [{"sku": "SKU-RING-001", "qty": 1, "unit_price": 800.0, "trace_id": "TRC-001"}],
                            "total_amount": 800.0,
                            "currency": "USD",
                            "payment_status": "paid",
                            "fulfillment_status": "delivered",
                        }
                    ]
                },
            )
            evt = append_audit(root, "ceo", "review_passed", "batch", "BATCH-001", ceo_reviewed=True, founder_approval_ref="APR-003")
            self.assertEqual(evt["event_id"], "EVT-0001")
            self.assertEqual(validate_workspace(root), [])
            report = generate_executive_report(root)
            text = report.read_text(encoding="utf-8")
            self.assertIn("PASS", text)
            self.assertIn("800.00", text)


if __name__ == "__main__":
    unittest.main()
