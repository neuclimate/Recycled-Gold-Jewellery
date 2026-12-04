import Link from "next/link";

export default function GuaranteePage() {
  return (
    <div>
      <section className="bg-[#dbdbdb] py-16">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6f1f]">
            NeuClimate Trust &amp; Circularity Policy · Active (APR-005)
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#0d141a] sm:text-5xl">
            100% Lifetime Exchange &amp; 80% Cash Buyback
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#56585e]">
            Every NeuClimate piece crafted in recycled 14K, 18K, or 22K gold and certified lab-grown
            diamonds carries long-term value protection backed by your BIS HUID mark and scannable QR
            Digital Passport.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f1f1f1] p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9a6f1f]">
                Option 01 · Lifetime Upgrade
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0d141a]">100% Lifetime Exchange</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#56585e]">
                <li>• <strong className="text-[#0d141a]">100%</strong> prevailing IBJA rate on net recycled gold weight (14K / 18K / 22K).</li>
                <li>• <strong className="text-[#0d141a]">100%</strong> original invoice value on IGI / SGL certified lab-grown stones (0.25 ct &amp; above).</li>
                <li>• Making charges &amp; 3% GST excluded; upgrade into any new NeuClimate design.</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#f1f1f1] p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0d1b2b]">
                Option 02 · Direct Buyback
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0d141a]">80% Cash Buyback</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#56585e]">
                <li>• <strong className="text-[#0d141a]">80%</strong> net payout on prevailing IBJA gold value + original certified stone value.</li>
                <li>• Making charges &amp; 3% GST excluded.</li>
                <li>• <strong className="text-[#0d141a]">15-day</strong> Kolkata QC inspection verifying intact BIS HUID, Trace ID &amp; stone cert.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0d1b2b] py-16 text-white">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6">
          <h3 className="text-2xl font-bold text-[#e5c158] sm:text-3xl">
            Kolkata Old-Gold Toll-Refining Service
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">
            Have unworn family gold sitting in a locker? Bring it to our Kolkata salon for transparent
            AML/KYC intake, melting, and fire-assay yield verification. We refine your gold into
            certified 14K / 18K / 22K recycled casting grain and craft your new bespoke piece—zero new
            mining required.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/passport/TRC-SAMPLE-001"
              className="rounded-full bg-[#176be0] px-7 py-3 text-xs font-medium text-white hover:bg-[#145bc0] transition"
            >
              Inspect Sample QR Passport
            </Link>
            <Link
              href="/#collections"
              className="rounded-full bg-[#21272e] px-7 py-3 text-xs font-medium text-[#e5c158] hover:bg-[#2c343d] transition"
            >
              Browse 18K &amp; 22K Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
