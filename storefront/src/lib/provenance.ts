import fs from "node:fs";
import path from "node:path";

export interface PassportRecord {
  traceId: string;
  isSample: boolean;
  sku: string;
  productName: string;
  karatage: string;
  hallmarkStandard: string;
  hallmarkCode: string;
  assayPurityPct: number;
  sourceChannel: string;
  supplierName: string;
  supplierLocation: string;
  lotId: string;
  batchId: string;
  recycledCertRef: string;
  stoneCertRef: string | null;
  qcVerdict: "pass" | "hold" | "fail";
  physicalCardIssued: boolean;
  verifiedAt: string;
}

export const SAMPLE_PASSPORT: PassportRecord = {
  traceId: "TRC-SAMPLE-001",
  isSample: true,
  sku: "NC-18K-SOL-01",
  productName: "Sundarban Canopy Solitaire Ring (Sample Digital Passport)",
  karatage: "18K (750)",
  hallmarkStandard: "BIS_HUID",
  hallmarkCode: "NC750K",
  assayPurityPct: 75.2,
  sourceChannel: "Certified 24K Recycled Refiner Grain + Toll-Refined Circular Lot",
  supplierName: "Authorised Indian Recycled Refiner (Pending Gate 1 Onboarding)",
  supplierLocation: "Kolkata / West Bengal Karigar Atelier",
  lotId: "LOT-20261203-001",
  batchId: "BATCH-001",
  recycledCertRef: "RJC-COC-SAMPLE-2026",
  stoneCertRef: "IGI-LG-SAMPLE-4501",
  qcVerdict: "pass",
  physicalCardIssued: true,
  verifiedAt: "2026-12-03",
};

interface RawInventory {
  gold_lots?: Array<Record<string, unknown>>;
  production_batches?: Array<Record<string, unknown>>;
  trace_records?: Array<Record<string, unknown>>;
}

interface RawSuppliers {
  records?: Array<Record<string, unknown>>;
}

interface RawProducts {
  skus?: Array<Record<string, unknown>>;
}

function readJsonSafe<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getPassportByTraceId(traceId: string): PassportRecord | null {
  const normalized = traceId.trim().toUpperCase();
  if (normalized === SAMPLE_PASSPORT.traceId) {
    return SAMPLE_PASSPORT;
  }

  const dbRoot = path.resolve(process.cwd(), "..", "DATABASE");
  const inventory = readJsonSafe<RawInventory>(path.join(dbRoot, "Inventory", "inventory.json"), {});
  const suppliers = readJsonSafe<RawSuppliers>(path.join(dbRoot, "Suppliers", "suppliers.json"), {});
  const products = readJsonSafe<RawProducts>(path.join(dbRoot, "Products", "skus.json"), {});

  const trace = (inventory.trace_records ?? []).find(
    (t) => String(t.trace_id ?? "").toUpperCase() === normalized || String(t.hallmark_code ?? "").toUpperCase() === normalized
  );
  if (!trace) return null;

  const supplier = (suppliers.records ?? []).find((s) => s.supplier_id === trace.supplier_id);
  const lot = (inventory.gold_lots ?? []).find((l) => l.lot_id === trace.lot_id);
  const sku = (products.skus ?? []).find((p) => p.sku === trace.sku);

  return {
    traceId: String(trace.trace_id),
    isSample: false,
    sku: String(trace.sku),
    productName: String(sku?.name ?? trace.sku),
    karatage: String(sku?.karatage ?? "Verified"),
    hallmarkStandard: String(trace.hallmark_standard ?? "BIS_HUID"),
    hallmarkCode: String(trace.hallmark_code ?? "PENDING"),
    assayPurityPct: Number(trace.assay_purity_pct ?? 0),
    sourceChannel:
      lot?.source_channel === "scrap_toll_refined"
        ? "AML/KYC Verified Toll-Refined Scrap Gold"
        : "Certified 24K Recycled Refiner Bullion",
    supplierName: String(supplier?.name ?? trace.supplier_id),
    supplierLocation: String(supplier?.location ?? "India"),
    lotId: String(trace.lot_id),
    batchId: String(trace.batch_id),
    recycledCertRef: String(trace.recycled_cert_ref ?? "PENDING"),
    stoneCertRef: trace.stone_cert_ref ? String(trace.stone_cert_ref) : null,
    qcVerdict: (trace.qc_verdict as "pass" | "hold" | "fail") ?? "hold",
    physicalCardIssued: Boolean(trace.physical_card_issued),
    verifiedAt: String(trace.verified_at ?? "Pending"),
  };
}
