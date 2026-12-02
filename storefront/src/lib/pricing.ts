export type Karatage = "14K" | "18K" | "22K";
export type PricingMode = "ibja_daily_formula" | "buffered_fixed_msrp";

export interface CatalogItem {
  sku: string;
  name: string;
  collection: string;
  category: "Ring" | "Necklace" | "Earring" | "Bracelet" | "Pendant";
  karatage: Karatage;
  alloyColor: string;
  goldWeightG: number;
  makingChargeInr: number;
  stoneSpec: string;
  stoneCostInr: number;
  leadTimeDays: string;
  cadRenderSummary: string;
  co2SavedKg: number;
}

export const KARAT_PURITY: Record<Karatage, number> = {
  "22K": 0.916,
  "18K": 0.75,
  "14K": 0.585,
};

export interface PriceBreakdown {
  karatRatePerG: number;
  goldValueInr: number;
  makingChargeInr: number;
  stoneCostInr: number;
  preGstSubtotalInr: number;
  gstInr: number;
  totalInr: number;
}

export function calculatePrice(
  item: CatalogItem,
  spot24kInrPerG: number,
  mode: PricingMode,
  bufferPct = 6.0
): PriceBreakdown {
  const purity = KARAT_PURITY[item.karatage];
  const baseKaratRate = spot24kInrPerG * purity;
  const effectiveKaratRate =
    mode === "buffered_fixed_msrp" ? baseKaratRate * (1 + bufferPct / 100) : baseKaratRate;

  const goldValueInr = item.goldWeightG * effectiveKaratRate;
  const preGstSubtotalInr = goldValueInr + item.makingChargeInr + item.stoneCostInr;
  const gstInr = preGstSubtotalInr * 0.03;
  const totalInr = preGstSubtotalInr + gstInr;

  return {
    karatRatePerG: Math.round(effectiveKaratRate),
    goldValueInr: Math.round(goldValueInr),
    makingChargeInr: item.makingChargeInr,
    stoneCostInr: item.stoneCostInr,
    preGstSubtotalInr: Math.round(preGstSubtotalInr),
    gstInr: Math.round(gstInr),
    totalInr: Math.round(totalInr),
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Curated 18K & 22K Made-to-Order launch catalog preview (CAD-rendered, zero pre-cast stock).
 * Final BOMs & pricing are gated by CEO Review + Founder Gate 4/5 before live checkout.
 */
export const MTO_CATALOG: CatalogItem[] = [
  {
    sku: "NC-18K-SOL-01",
    name: "Sundarban Canopy Solitaire Ring",
    collection: "Circular Solitaire",
    category: "Ring",
    karatage: "18K",
    alloyColor: "Recycled Yellow Gold",
    goldWeightG: 3.4,
    makingChargeInr: 4200,
    stoneSpec: "0.45 ct IGI Lab-Grown Oval Diamond (EF-VVS)",
    stoneCostInr: 18500,
    leadTimeDays: "10–14 Days MTO",
    cadRenderSummary: "Low-profile cathedral setting with recycled botanical gallery filigree",
    co2SavedKg: 42,
  },
  {
    sku: "NC-22K-BAN-02",
    name: "Hooghly Heritage Kada Band",
    collection: "Kolkata Karigar",
    category: "Bracelet",
    karatage: "22K",
    alloyColor: "22K Burnished Gold",
    goldWeightG: 7.8,
    makingChargeInr: 6800,
    stoneSpec: "Plain 22K Recycled Gold",
    stoneCostInr: 0,
    leadTimeDays: "12–14 Days MTO",
    cadRenderSummary: "Hand-finished matte-and-mirror fluted surface by Kolkata karigars",
    co2SavedKg: 94,
  },
  {
    sku: "NC-18K-PND-03",
    name: "Zero-Mine Crescent Pendant",
    collection: "Everyday Circular",
    category: "Pendant",
    karatage: "18K",
    alloyColor: "Recycled Rose Gold",
    goldWeightG: 2.6,
    makingChargeInr: 3400,
    stoneSpec: "0.25 ct IGI Lab-Grown Pavé Diamonds",
    stoneCostInr: 9800,
    leadTimeDays: "10–12 Days MTO",
    cadRenderSummary: "Featherlight crescent arc engineered for daily comfort & strength",
    co2SavedKg: 31,
  },
  {
    sku: "NC-22K-EAR-04",
    name: "Lotus Petal Jhumka Drops",
    collection: "Kolkata Karigar",
    category: "Earring",
    karatage: "22K",
    alloyColor: "22K Antique Gold",
    goldWeightG: 5.5,
    makingChargeInr: 5600,
    stoneSpec: "Plain 22K Recycled Gold",
    stoneCostInr: 0,
    leadTimeDays: "12–14 Days MTO",
    cadRenderSummary: "Delicate granulations inspired by Bengal botanical craft",
    co2SavedKg: 66,
  },
  {
    sku: "NC-18K-NCK-05",
    name: "Botanical V-Line Chain Necklace",
    collection: "Everyday Circular",
    category: "Necklace",
    karatage: "18K",
    alloyColor: "Recycled Yellow Gold",
    goldWeightG: 4.2,
    makingChargeInr: 4900,
    stoneSpec: "0.30 ct SGL Lab-Grown Marquise & Round",
    stoneCostInr: 12400,
    leadTimeDays: "10–14 Days MTO",
    cadRenderSummary: "Articulated leaf-silhouette bar on a diamond-cut recycled cable chain",
    co2SavedKg: 51,
  },
  {
    sku: "NC-22K-RNG-06",
    name: "Heirloom Signet Ring",
    collection: "Circular Classics",
    category: "Ring",
    karatage: "22K",
    alloyColor: "22K Classic Gold",
    goldWeightG: 4.8,
    makingChargeInr: 4400,
    stoneSpec: "Plain 22K Recycled Gold",
    stoneCostInr: 0,
    leadTimeDays: "10–12 Days MTO",
    cadRenderSummary: "Comfort-fit heirloom signet with inner BIS HUID & Trace ID engraving",
    co2SavedKg: 58,
  },
];
