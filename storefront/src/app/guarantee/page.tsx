import Link from "next/link";

export default function GuaranteePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#c99738]/40 bg-white p-8 shadow-sm sm:p-12">
        <span className="inline-block rounded-full bg-[#d8e4dc] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#11382b]">
          NeuClimate Trust &amp; Circularity Policy
        </span>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-[#11382b] sm:text-5xl">
          100% Lifetime Exchange &amp; 80% Cash Buyback
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#181a18]/75">
          Every NeuClimate piece crafted in recycled 14K, 18K, or 22K gold and certified lab-grown
          diamonds carries long-term value protection backed by your BIS HUID mark and scannable QR
          Digital Passport. *(Drafted policy pending Founder Gate 5 activation.)*
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#c99738]/35 bg-[#faf7f0] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9a6f1f]">
              Option 01 · Lifetime Upgrade
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#11382b]">
              100% Lifetime Exchange
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#181a18]/80">
              <li>• <strong>100%</strong> prevailing IBJA rate on net recycled gold weight (14K / 18K / 22K).</li>
              <li>• <strong>100%</strong> original invoice value on IGI / SGL certified lab-grown stones (0.25 ct &amp; above).</li>
              <li>• Making charges &amp; 3% GST excluded; upgrade into any new NeuClimate design.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#c99738]/35 bg-[#faf7f0] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2d6a4f]">
              Option 02 · Direct Buyback
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#11382b]">
              80% Cash Buyback
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#181a18]/80">
              <li>• <strong>80%</strong> net payout on prevailing IBJA gold value + original certified stone value.</li>
              <li>• Making charges &amp; 3% GST excluded.</li>
              <li>• <strong>15-day</strong> Kolkata QC inspection verifying intact BIS HUID, Trace ID &amp; stone cert.</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#c99738]/30 bg-[#11382b] p-6 text-[#faf7f0]">
          <h3 className="font-serif text-2xl font-semibold text-[#e5c158]">
            Kolkata Old-Gold Toll-Refining Service
          </h3>
          <p className="mt-2 text-sm text-[#d8e4dc] leading-relaxed">
            Have unworn family gold sitting in a locker? Bring it to our Kolkata salon for transparent
            AML/KYC intake, melting, and fire-assay yield verification. We refine your gold into
            certified 14K / 18K / 22K recycled casting grain and craft your new bespoke piece—zero new
            mining required.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/passport/TRC-SAMPLE-001"
              className="gold-shimmer rounded-full px-5 py-2 text-xs font-semibold text-[#11382b]"
            >
              Inspect Sample QR Passport
            </Link>
            <Link
              href="/#collections"
              className="rounded-full border border-[#e5c158]/60 px-5 py-2 text-xs font-semibold text-[#e5c158]"
            >
              Browse 18K &amp; 22K MTO Catalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
