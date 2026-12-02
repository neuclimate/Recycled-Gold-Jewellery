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
    <section id="collections" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2d6a4f]">
            CAD-Rendered Made-to-Order Showcase · Zero Pre-Cast Stock
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#11382b]">
            18K &amp; 22K Circular Fine Jewellery
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#181a18]/75">
            Every design is cast to order by Kolkata karigars from verified recycled gold in{" "}
            <span className="font-medium text-[#11382b]">10–14 days</span>. Toggle below to compare{" "}
            <span className="font-medium text-[#11382b]">Daily IBJA Formula Pricing</span> against{" "}
            <span className="font-medium text-[#11382b]">Buffered Fixed MSRP</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["ALL", "18K", "22K"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKaratFilter(k)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider transition ${
                karatFilter === k
                  ? "bg-[#11382b] text-[#e5c158] border border-[#c99738]"
                  : "border border-[#c99738]/40 bg-white text-[#11382b] hover:border-[#c99738]"
              }`}
            >
              {k === "ALL" ? "All Karats" : `${k} Recycled Gold`}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Simulator Bar */}
      <div className="mt-8 rounded-2xl border border-[#c99738]/35 bg-white p-5 shadow-sm">
        <div className="grid gap-5 md:grid-cols-3 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9a6f1f]">
              Pricing Model Evaluator
            </p>
            <div className="mt-2 inline-flex rounded-full border border-[#c99738]/40 bg-[#faf7f0] p-1">
              <button
                type="button"
                onClick={() => setPricingMode("ibja_daily_formula")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  pricingMode === "ibja_daily_formula"
                    ? "bg-[#11382b] text-[#e5c158]"
                    : "text-[#11382b] hover:text-[#9a6f1f]"
                }`}
              >
                IBJA Daily Formula
              </button>
              <button
                type="button"
                onClick={() => setPricingMode("buffered_fixed_msrp")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  pricingMode === "buffered_fixed_msrp"
                    ? "bg-[#11382b] text-[#e5c158]"
                    : "text-[#11382b] hover:text-[#9a6f1f]"
                }`}
              >
                Buffered Fixed MSRP
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="spot-input" className="block text-xs font-semibold uppercase tracking-wider text-[#2d6a4f]">
              IBJA 24K Benchmark (INR / gram)
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="spot-input"
                type="number"
                min={4000}
                max={25000}
                step={50}
                value={spot24kInr}
                onChange={(e) => setSpot24kInr(Number(e.target.value) || 8000)}
                className="w-36 rounded-lg border border-[#c99738]/40 bg-[#faf7f0] px-3 py-1.5 font-mono text-sm text-[#11382b] focus:border-[#c99738] focus:outline-none"
              />
              <span className="text-xs text-[#181a18]/65">
                18K: {formatInr(spot24kInr * 0.75)}/g · 22K: {formatInr(spot24kInr * 0.916)}/g
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="buffer-input" className="block text-xs font-semibold uppercase tracking-wider text-[#2d6a4f]">
              MSRP Gold Volatility Buffer (%)
            </label>
            <div className="mt-2 flex items-center gap-3">
              <input
                id="buffer-input"
                type="range"
                min={2}
                max={12}
                step={0.5}
                value={bufferPct}
                onChange={(e) => setBufferPct(Number(e.target.value))}
                disabled={pricingMode !== "buffered_fixed_msrp"}
                className="w-32 accent-[#c99738] disabled:opacity-40"
              />
              <span className="font-mono text-sm font-medium text-[#11382b]">
                {pricingMode === "buffered_fixed_msrp" ? `+${bufferPct}%` : "0% (Live Spot)"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const breakdown = calculatePrice(item, spot24kInr, pricingMode, bufferPct);
          return (
            <article
              key={item.sku}
              className="flex flex-col justify-between rounded-2xl border border-[#c99738]/30 bg-white p-6 shadow-sm transition hover:border-[#c99738] hover:shadow-md"
            >
              <div>
                {/* CAD Preview Medallion */}
                <div className="relative flex h-44 flex-col items-center justify-center rounded-xl border border-[#c99738]/25 bg-gradient-to-br from-[#11382b] via-[#174636] to-[#0d2b21] p-4 text-center">
                  <span className="absolute left-3 top-3 rounded-full border border-[#e5c158]/40 bg-[#11382b]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#e5c158]">
                    {item.karatage} · {item.leadTimeDays}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#2d6a4f] px-2.5 py-0.5 text-[10px] font-medium text-[#faf7f0]">
                    -{item.co2SavedKg} kg CO₂e
                  </span>

                  <div className="mt-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#e5c158]/60 bg-[#c99738]/15 text-[#e5c158]">
                    <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <circle cx="16" cy="18" r="8" />
                      <path d="M12 10l4-5 4 5-4 3-4-3Z" fill="currentColor" fillOpacity="0.3" />
                    </svg>
                  </div>
                  <p className="mt-2 font-mono text-[11px] tracking-widest text-[#d8e4dc]">
                    CAD PREVIEW · {item.sku}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2d6a4f]">
                    {item.collection} · {item.alloyColor}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#11382b]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#181a18]/75 leading-relaxed">
                    {item.cadRenderSummary}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 rounded-xl bg-[#faf7f0] p-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#181a18]/70">
                      Recycled Gold ({item.goldWeightG}g × {formatInr(breakdown.karatRatePerG)})
                    </span>
                    <span className="font-mono font-medium">{formatInr(breakdown.goldValueInr)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#181a18]/70">Kolkata Karigar Making</span>
                    <span className="font-mono font-medium">{formatInr(breakdown.makingChargeInr)}</span>
                  </div>
                  {breakdown.stoneCostInr > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#181a18]/70">{item.stoneSpec}</span>
                      <span className="font-mono font-medium">{formatInr(breakdown.stoneCostInr)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#c99738]/20 pt-1.5">
                    <span className="text-[#181a18]/70">GST (3%)</span>
                    <span className="font-mono">{formatInr(breakdown.gstInr)}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-semibold text-[#11382b]">
                    <span>Total MTO Price</span>
                    <span className="font-mono text-[#9a6f1f]">{formatInr(breakdown.totalInr)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <Link
                  href="/passport/TRC-SAMPLE-001"
                  className="text-xs font-medium text-[#2d6a4f] underline underline-offset-4 hover:text-[#11382b]"
                >
                  Sample QR Passport
                </Link>
                <a
                  href={`#kolkata-salon`}
                  className="rounded-full bg-[#11382b] px-4 py-2 text-xs font-semibold text-[#e5c158] hover:bg-[#194d3c] transition"
                >
                  Reserve MTO Slot
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
