"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MTO_CATALOG,
  PricingMode,
  calculatePrice,
  formatInr,
  type Karatage,
} from "@/lib/pricing";

export default function CatalogSection() {
  const [karatFilter, setKaratFilter] = useState<"ALL" | Karatage>("ALL");
  const [pricingMode, setPricingMode] = useState<PricingMode>("ibja_daily_formula");
  const [spot24kInr, setSpot24kInr] = useState<number>(8000);
  const [bufferPct, setBufferPct] = useState<number>(6);

  const visibleItems = MTO_CATALOG.filter(
    (item) => karatFilter === "ALL" || item.karatage === karatFilter
  );

  return (
    <section id="collections" className="bg-white py-20">
      <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6f1f]">
              CAD-Rendered Made-to-Order Showcase · Zero Pre-Cast Stock
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight text-[#0d141a] sm:text-5xl">
              18K &amp; 22K Circular Fine Jewellery
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#56585e]">
              Every design is cast to order by Kolkata karigars from verified recycled gold in{" "}
              <span className="font-semibold text-[#0d141a]">10–14 days</span>. Compare{" "}
              <span className="font-semibold text-[#0d141a]">Daily IBJA Formula Pricing</span> against{" "}
              <span className="font-semibold text-[#0d141a]">Buffered Fixed MSRP</span> below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "18K", "22K"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKaratFilter(k)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider transition ${
                  karatFilter === k
                    ? "bg-black text-[#e5c158]"
                    : "bg-[#f1f1f1] text-[#0d141a] hover:bg-[#dbdbdb]"
                }`}
              >
                {k === "ALL" ? "All Karats" : `${k} Recycled Gold`}
              </button>
            ))}
          </div>
        </div>

        {/* Flat #F1F1F1 Pricing Evaluator echoing neuclimate.com input surfaces */}
        <div className="mt-10 rounded-2xl bg-[#f1f1f1] p-6">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0d141a]">
                Pricing Model Evaluator
              </p>
              <div className="mt-2.5 inline-flex rounded-full bg-white p-1">
                <button
                  type="button"
                  onClick={() => setPricingMode("ibja_daily_formula")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    pricingMode === "ibja_daily_formula"
                      ? "bg-[#0d1b2b] text-[#e5c158]"
                      : "text-[#56585e] hover:text-[#0d141a]"
                  }`}
                >
                  IBJA Daily Formula
                </button>
                <button
                  type="button"
                  onClick={() => setPricingMode("buffered_fixed_msrp")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    pricingMode === "buffered_fixed_msrp"
                      ? "bg-[#0d1b2b] text-[#e5c158]"
                      : "text-[#56585e] hover:text-[#0d141a]"
                  }`}
                >
                  Buffered Fixed MSRP
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="spot-input"
                className="block text-xs font-bold uppercase tracking-wider text-[#0d141a]"
              >
                IBJA 24K Benchmark (INR / gram)
              </label>
              <div className="mt-2.5 flex items-center gap-3">
                <input
                  id="spot-input"
                  type="number"
                  min={4000}
                  max={25000}
                  step={50}
                  value={spot24kInr}
                  onChange={(e) => setSpot24kInr(Number(e.target.value) || 8000)}
                  className="h-11 w-36 rounded-lg bg-white px-3.5 font-mono text-sm text-[#0d141a] focus:outline-none focus:ring-2 focus:ring-[#c99738]"
                />
                <span className="text-xs text-[#56585e]">
                  18K: {formatInr(spot24kInr * 0.75)}/g · 22K: {formatInr(spot24kInr * 0.916)}/g
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="buffer-input"
                className="block text-xs font-bold uppercase tracking-wider text-[#0d141a]"
              >
                MSRP Volatility Buffer (%)
              </label>
              <div className="mt-2.5 flex items-center gap-3">
                <input
                  id="buffer-input"
                  type="range"
                  min={2}
                  max={12}
                  step={0.5}
                  value={bufferPct}
                  onChange={(e) => setBufferPct(Number(e.target.value))}
                  disabled={pricingMode !== "buffered_fixed_msrp"}
                  className="w-36 accent-[#0d1b2b] disabled:opacity-40"
                />
                <span className="font-mono text-sm font-semibold text-[#0d141a]">
                  {pricingMode === "buffered_fixed_msrp" ? `+${bufferPct}%` : "0% (Live Spot)"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Borderless Editorial Cards matching neuclimate.com */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const breakdown = calculatePrice(item, spot24kInr, pricingMode, bufferPct);
            return (
              <article key={item.sku} className="flex flex-col justify-between">
                <div>
                  {/* Rounded Media Medallion */}
                  <div className="relative flex h-52 flex-col items-center justify-center rounded-2xl bg-[#0d1b2b] p-5 text-center">
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#21272e] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#e5c158]">
                      {item.karatage} · {item.leadTimeDays}
                    </span>
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium text-white">
                      -{item.co2SavedKg} kg CO₂e
                    </span>

                    <div className="mt-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#e5c158]/60 bg-[#c99738]/15 text-[#e5c158]">
                      <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="16" cy="18" r="8" />
                        <path d="M12 10l4-5 4 5-4 3-4-3Z" fill="currentColor" fillOpacity="0.3" />
                      </svg>
                    </div>
                    <p className="mt-3 font-mono text-[11px] tracking-widest text-white/75">
                      CAD PREVIEW · {item.sku}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a6f1f]">
                      {item.collection} · {item.alloyColor}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#0d141a]">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#56585e]">
                      {item.cadRenderSummary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 rounded-xl bg-[#f1f1f1] p-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#56585e]">
                        Recycled Gold ({item.goldWeightG}g × {formatInr(breakdown.karatRatePerG)})
                      </span>
                      <span className="font-mono font-medium text-[#0d141a]">
                        {formatInr(breakdown.goldValueInr)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#56585e]">Kolkata Karigar Making</span>
                      <span className="font-mono font-medium text-[#0d141a]">
                        {formatInr(breakdown.makingChargeInr)}
                      </span>
                    </div>
                    {breakdown.stoneCostInr > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#56585e]">{item.stoneSpec}</span>
                        <span className="font-mono font-medium text-[#0d141a]">
                          {formatInr(breakdown.stoneCostInr)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#dbdbdb] pt-1.5">
                      <span className="text-[#56585e]">GST (3%)</span>
                      <span className="font-mono text-[#0d141a]">{formatInr(breakdown.gstInr)}</span>
                    </div>
                    <div className="flex justify-between pt-1 text-sm font-bold text-[#0d141a]">
                      <span>Total MTO Price</span>
                      <span className="font-mono text-[#9a6f1f]">{formatInr(breakdown.totalInr)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Link
                    href="/passport/TRC-SAMPLE-001"
                    className="text-xs font-semibold text-[#0d141a] underline underline-offset-4 hover:text-[#9a6f1f]"
                  >
                    Sample QR Passport
                  </Link>
                  <a
                    href="#kolkata-salon"
                    className="rounded-full bg-[#21272e] px-5 py-2.5 text-xs font-medium text-white hover:bg-black transition"
                  >
                    Reserve MTO Slot
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
