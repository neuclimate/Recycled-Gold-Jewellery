import Link from "next/link";
import CatalogSection from "@/components/CatalogSection";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#c99738]/25 bg-gradient-to-b from-[#11382b] via-[#133e30] to-[#194a39] text-[#faf7f0]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5c158]/40 bg-[#e5c158]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158]">
              Kolkata · 100% Recycled Gold · Zero New Mining
            </span>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Pure Recycled Gold.{" "}
              <span className="text-[#e5c158]">Climate-Positive Luxury.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d8e4dc]">
              NeuClimate crafts bespoke and made-to-order <strong className="text-[#faf7f0]">18K &amp; 22K</strong> fine
              jewellery exclusively from verified recycled gold and certified lab-grown diamonds—hand-finished by master
              karigars in Kolkata with full <strong className="text-[#faf7f0]">BIS HUID</strong> &amp; scannable{" "}
              <strong className="text-[#faf7f0]">QR Digital Passport</strong> provenance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#collections"
                className="gold-shimmer rounded-full px-6 py-3 text-sm font-semibold text-[#11382b] shadow-md transition hover:opacity-95"
              >
                Explore 18K &amp; 22K MTO Catalog
              </a>
              <Link
                href="/passport/TRC-SAMPLE-001"
                className="rounded-full border border-[#e5c158]/60 px-6 py-3 text-sm font-semibold text-[#e5c158] hover:bg-[#e5c158]/10 transition"
              >
                Verify QR Digital Passport
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e5c158]/35 bg-[#0d2b21]/80 p-7 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-[#e5c158]/20 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#e5c158]">
                    Circular Gold Guarantee
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold">
                    Every Gram Accounted For
                  </p>
                </div>
                <span className="rounded-full bg-[#2d6a4f] px-3 py-1 font-mono text-xs text-[#faf7f0]">
                  BIS HUID
                </span>
              </div>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#d8e4dc]">Gold Source</dt>
                  <dd className="text-right font-medium text-[#faf7f0]">
                    Authorised 24K Recycled Refiners &amp; AML/KYC Toll-Refined Scrap
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#d8e4dc]">Gemstone Standard</dt>
                  <dd className="text-right font-medium text-[#faf7f0]">
                    100% Lab-Grown Diamonds (IGI / SGL)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#d8e4dc]">Craftsmanship</dt>
                  <dd className="text-right font-medium text-[#faf7f0]">
                    Made-to-Order in Kolkata (10–14 Days)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#d8e4dc]">Tax &amp; Transparency</dt>
                  <dd className="text-right font-mono text-[#e5c158]">
                    Spot / MSRP Breakdown + 3% GST
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Provenance Strip */}
      <section id="circular-craft" className="border-b border-[#c99738]/20 bg-[#f3ede0]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-4">
          {[
            {
              step: "01",
              title: "Authorised Recycled Sourcing",
              desc: "24K recycled grain from verified refiners & AML/KYC toll-refined scrap lots.",
            },
            {
              step: "02",
              title: "Kolkata Karigar Craft",
              desc: "Cast and hand-finished to order with full gold-weight conservation tracking.",
            },
            {
              step: "03",
              title: "Assay & BIS HUID",
              desc: "Verified purity (750 / 916), IGI lab-grown cert, and 6-digit BIS HUID mark.",
            },
            {
              step: "04",
              title: "QR Digital Passport",
              desc: "Physical authenticity card + scannable Trace ID history on neuclimate.com.",
            },
          ].map((stage) => (
            <div key={stage.step} className="rounded-2xl border border-[#c99738]/25 bg-[#faf7f0] p-5">
              <span className="font-mono text-xs font-semibold text-[#9a6f1f]">STAGE {stage.step}</span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#11382b]">{stage.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#181a18]/75">{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Catalog & Pricing Simulator */}
      <CatalogSection />

      {/* Kolkata Salon & WhatsApp Clienteling */}
      <section id="kolkata-salon" className="border-t border-[#c99738]/25 bg-[#f3ede0] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#c99738]/40 bg-[#11382b] p-8 text-[#faf7f0] sm:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5c158]">
                  Kolkata Appointment Salon &amp; Old-Gold Exchange
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                  Design Bespoke or Toll-Refine Your Family Gold
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#d8e4dc]">
                  Book a private consultation in Kolkata to view CAD proportions, refine heirloom scrap gold
                  transparently via fire assay, or commission a custom 18K / 22K piece.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <Link
                  href="/passport"
                  className="gold-shimmer w-full rounded-full px-6 py-3 text-center text-sm font-semibold text-[#11382b] sm:w-auto"
                >
                  Open QR Traceability Lookup
                </Link>
                <p className="text-xs text-[#d8e4dc]">
                  WhatsApp Clienteling &amp; Appointment Desk · Kolkata, West Bengal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
