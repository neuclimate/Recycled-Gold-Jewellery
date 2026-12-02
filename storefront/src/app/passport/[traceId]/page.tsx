import Link from "next/link";
import { getPassportByTraceId } from "@/lib/provenance";

export const dynamic = "force-dynamic";

export default async function TracePassportPage({
  params,
}: {
  params: Promise<{ traceId: string }>;
}) {
  const { traceId } = await params;
  const passport = getPassportByTraceId(decodeURIComponent(traceId));

  if (!passport) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 text-center">
        <div className="rounded-3xl border border-[#c99738]/40 bg-white p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#9a6f1f]">
            Trace ID Not Found
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#11382b]">
            No Verified Passport for &ldquo;{traceId}&rdquo;
          </h1>
          <p className="mt-3 text-sm text-[#181a18]/75">
            NeuClimate only publishes passports for pieces that have passed assay testing, BIS HUID
            hallmarking, and Quality &amp; Compliance clearance.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/passport"
              className="rounded-full bg-[#11382b] px-5 py-2.5 text-xs font-semibold text-[#e5c158]"
            >
              Try Another Code
            </Link>
            <Link
              href="/passport/TRC-SAMPLE-001"
              className="rounded-full border border-[#c99738] px-5 py-2.5 text-xs font-semibold text-[#11382b]"
            >
              View Sample Passport
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {passport.isSample && (
        <div className="mb-6 rounded-2xl border border-[#c99738]/50 bg-[#fff8e7] px-5 py-3 text-xs text-[#7a5412]">
          <strong>Preview Mode:</strong> Showing sample digital passport <span className="font-mono">TRC-SAMPLE-001</span>.
          Live orders read directly from <span className="font-mono">DATABASE/Inventory/inventory.json</span>.
        </div>
      )}

      <div className="overflow-hidden rounded-3xl border border-[#c99738]/40 bg-white shadow-md">
        <div className="bg-[#11382b] px-6 py-8 text-[#faf7f0] sm:px-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c158]">
                NeuClimate Digital Provenance Passport
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                {passport.productName}
              </h1>
              <p className="mt-1 font-mono text-xs text-[#d8e4dc]">
                Trace ID: {passport.traceId} · SKU: {passport.sku}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e5c158]/40 bg-[#0d2b21] px-4 py-3 text-right">
              <p className="text-[10px] uppercase tracking-widest text-[#e5c158]">QC Verdict</p>
              <p className="mt-0.5 font-mono text-lg font-semibold uppercase text-[#7ef0b5]">
                {passport.qcVerdict}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#c99738]/25 bg-[#faf7f0] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2d6a4f]">
                  BIS HUID Hallmark
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-[#11382b]">
                  {passport.hallmarkCode}
                </p>
                <p className="mt-1 text-xs text-[#181a18]/70">
                  Standard: {passport.hallmarkStandard} · {passport.karatage}
                </p>
              </div>
              <div className="rounded-2xl border border-[#c99738]/25 bg-[#faf7f0] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2d6a4f]">
                  Verified Assay Purity
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-[#11382b]">
                  {passport.assayPurityPct.toFixed(2)}%
                </p>
                <p className="mt-1 text-xs text-[#181a18]/70">Zero-mining verified gold lot</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#c99738]/25 p-5">
              <h2 className="font-serif text-2xl font-semibold text-[#11382b]">
                Chain-of-Custody Ledger
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#c99738]/15 pb-2">
                  <dt className="text-[#181a18]/70">Recycled Source Channel</dt>
                  <dd className="text-right font-medium text-[#11382b]">{passport.sourceChannel}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#c99738]/15 pb-2">
                  <dt className="text-[#181a18]/70">Authorised Refiner / Atelier</dt>
                  <dd className="text-right font-medium text-[#11382b]">
                    {passport.supplierName} ({passport.supplierLocation})
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#c99738]/15 pb-2">
                  <dt className="text-[#181a18]/70">Gold Lot &amp; Batch ID</dt>
                  <dd className="text-right font-mono text-xs text-[#11382b]">
                    {passport.lotId} → {passport.batchId}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#c99738]/15 pb-2">
                  <dt className="text-[#181a18]/70">Recycled Origin Certificate</dt>
                  <dd className="text-right font-mono text-xs text-[#2d6a4f]">{passport.recycledCertRef}</dd>
                </div>
                {passport.stoneCertRef && (
                  <div className="flex justify-between gap-4 border-b border-[#c99738]/15 pb-2">
                    <dt className="text-[#181a18]/70">Lab-Grown Stone Certificate</dt>
                    <dd className="text-right font-mono text-xs text-[#2d6a4f]">{passport.stoneCertRef}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#181a18]/70">Physical Authenticity Card</dt>
                  <dd className="text-right font-medium text-[#11382b]">
                    {passport.physicalCardIssued ? "Issued & Matched" : "Pending"} ({passport.verifiedAt})
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* QR Badge Card */}
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[#c99738]/35 bg-[#faf7f0] p-6 text-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9a6f1f]">
                neuclimate.com/passport
              </p>
              <div className="mx-auto mt-4 flex h-40 w-40 items-center justify-center rounded-2xl border border-[#c99738]/40 bg-white p-3">
                {/* Deterministic QR-style provenance seal */}
                <svg viewBox="0 0 42 42" className="h-full w-full text-[#11382b]" fill="currentColor">
                  <path d="M2 2h12v12H2V2Zm2 2v8h8V4H4Zm2 2h4v4H6V6Zm22-4h12v12H28V2Zm2 2v8h8V4h-8Zm2 2h4v4h-4V6ZM2 28h12v12H2V28Zm2 2v8h8v-8H4Zm2 2h4v4H6v-4Z" />
                  <rect x="17" y="4" width="3" height="3" />
                  <rect x="22" y="4" width="3" height="3" />
                  <rect x="17" y="10" width="6" height="3" />
                  <rect x="4" y="17" width="3" height="6" />
                  <rect x="10" y="17" width="6" height="3" />
                  <rect x="19" y="18" width="5" height="5" fill="#c99738" />
                  <rect x="27" y="17" width="4" height="4" />
                  <rect x="34" y="17" width="6" height="3" />
                  <rect x="17" y="27" width="4" height="4" />
                  <rect x="24" y="25" width="4" height="4" />
                  <rect x="31" y="27" width="4" height="4" />
                  <rect x="37" y="33" width="3" height="7" />
                  <rect x="21" y="35" width="8" height="3" />
                </svg>
              </div>
              <p className="mt-3 font-mono text-xs text-[#11382b]">{passport.traceId}</p>
            </div>

            <Link
              href="/"
              className="mt-6 w-full rounded-full border border-[#c99738] bg-[#11382b] px-4 py-2 text-xs font-semibold text-[#e5c158] hover:bg-[#194d3c] transition"
            >
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
