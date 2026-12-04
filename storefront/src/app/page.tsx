import Link from "next/link";
import CatalogSection from "@/components/CatalogSection";

export default function HomePage() {
  return (
    <div>
      {/* Full-Bleed Midnight Navy Hero echoing neuclimate.com */}
      <section className="relative overflow-hidden bg-[#0d1b2b] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(201,151,56,0.35), transparent 50%), radial-gradient(circle at 20% 80%, rgba(23,107,224,0.22), transparent 55%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[78vh] max-w-[1224px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e5c158]">
            Kolkata · 100% Recycled Gold · Zero New Mining
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-[1.2] tracking-tight sm:text-6xl">
            Empowering Fine Jewellery for a{" "}
            <span className="text-[#e5c158]">Sustainable Future</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Handcrafted 18K &amp; 22K Made-to-Order fine jewellery from verified recycled gold and
            certified lab-grown diamonds—BIS HUID hallmarked with a scannable QR Digital Passport.
          </p>

          {/* Dual Pill CTAs matching neuclimate.com #21272E */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#collections"
              className="rounded-full bg-[#21272e] px-9 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#2c343d]"
            >
              Explore 18K &amp; 22K
            </a>
            <Link
              href="/passport/TRC-SAMPLE-001"
              className="rounded-full bg-[#21272e] px-9 py-4 text-sm font-medium text-[#e5c158] shadow-sm transition hover:bg-[#2c343d]"
            >
              Verify QR Passport
            </Link>
          </div>

          {/* 5-Star Trust Anchor echoing neuclimate.com hero bottom */}
          <div className="mt-14 flex flex-col items-center gap-1.5">
            <span className="tracking-[0.25em] text-white text-sm" aria-label="5 out of 5 trust rating">
              ★★★★★
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/70">
              BIS HUID · 100% Lifetime Exchange · 3% GST Transparent
            </span>
          </div>
        </div>
      </section>

      {/* Alternating Light Grey Editorial Band (#F1F1F1) */}
      <section id="circular-craft" className="bg-[#f1f1f1] py-20">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6f1f]">
              Circular Gold Architecture
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight text-[#0d141a] sm:text-5xl">
              Every Gram Accounted For
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Authorised Recycled Sourcing",
                desc: "24K recycled grain from verified refiners & AML/KYC toll-refined scrap converted into 14K, 18K & 22K casting grain.",
              },
              {
                step: "02",
                title: "Kolkata Karigar Craft",
                desc: "Cast and hand-finished to order in 10–14 days with full gold conservation tracking.",
              },
              {
                step: "03",
                title: "Assay & BIS HUID",
                desc: "Verified purity (585 / 750 / 916), IGI lab-grown diamond cert, and 6-digit BIS HUID hallmark.",
              },
              {
                step: "04",
                title: "QR Digital Passport",
                desc: "Physical authenticity card + scannable Trace ID history hosted on neuclimate.com.",
              },
            ].map((stage) => (
              <div key={stage.step} className="rounded-2xl bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#c99738]">
                  STAGE {stage.step}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#0d141a]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#56585e]">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pure White Catalog & Pricing Simulator Band */}
      <CatalogSection />

      {/* Midnight Navy Appointment Band echoing neuclimate.com "Book Your Appointment" */}
      <section id="kolkata-salon" className="bg-[#0d1b2b] py-20 text-white">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c158]">
                Kolkata Private Salon &amp; Old-Gold Toll-Refining
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
                Book Your Appointment
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                Meet our team in Kolkata to review CAD proportions, toll-refine unworn family gold
                through fire assay, or commission custom 18K &amp; 22K recycled-gold pieces.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <Link
                href="/passport"
                className="rounded-full bg-[#176be0] px-9 py-4 text-sm font-medium text-white transition hover:bg-[#145bc0]"
              >
                Schedule / Verify
              </Link>
              <Link
                href="/guarantee"
                className="rounded-full bg-[#21272e] px-8 py-4 text-sm font-medium text-[#e5c158] transition hover:bg-[#2c343d]"
              >
                Exchange Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
