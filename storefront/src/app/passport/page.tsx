"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PassportLookupPage() {
  const [traceId, setTraceId] = useState("TRC-SAMPLE-001");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = traceId.trim();
    if (trimmed) {
      router.push(`/passport/${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl bg-[#f1f1f1] p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6f1f]">
            NeuClimate Provenance Engine
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#0d141a] sm:text-4xl">
            Verify Your Recycled Gold Passport
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#56585e]">
            Enter the <span className="font-mono font-semibold text-[#0d141a]">Trace ID</span> or{" "}
            <span className="font-mono font-semibold text-[#0d141a]">BIS HUID</span> code from your
            NeuClimate physical authenticity card to inspect verified recycled-gold origin, assay
            purity, and Kolkata batch history.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={traceId}
              onChange={(e) => setTraceId(e.target.value)}
              placeholder="e.g. TRC-001 or TRC-SAMPLE-001"
              className="h-12 flex-1 rounded-full bg-white px-6 font-mono text-sm text-[#0d141a] focus:outline-none focus:ring-2 focus:ring-[#c99738]"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-black px-8 text-sm font-medium text-white hover:bg-[#1d1e20] transition"
            >
              Verify Passport
            </button>
          </form>

          <div className="mt-8 rounded-xl bg-white p-5 text-xs text-[#56585e]">
            <p className="font-bold uppercase tracking-wider text-[#9a6f1f]">Preview Demo Passport</p>
            <p className="mt-1.5">
              Preview the full customer QR Digital Passport layout using{" "}
              <Link
                href="/passport/TRC-SAMPLE-001"
                className="font-mono font-semibold text-[#0d141a] underline underline-offset-4"
              >
                TRC-SAMPLE-001
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
