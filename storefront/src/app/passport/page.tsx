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
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#c99738]/40 bg-white p-8 shadow-sm sm:p-10">
        <span className="inline-block rounded-full bg-[#d8e4dc] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#11382b]">
          NeuClimate Provenance Engine
        </span>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-[#11382b]">
          Verify Your Recycled Gold Passport
        </h1>
        <p className="mt-2 text-sm text-[#181a18]/75">
          Enter the <span className="font-mono font-medium">Trace ID</span> or{" "}
          <span className="font-mono font-medium">BIS HUID</span> code from your NeuClimate physical
          authenticity card to inspect its verified recycled-gold origin, assay purity, and Kolkata batch
          history.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={traceId}
            onChange={(e) => setTraceId(e.target.value)}
            placeholder="e.g. TRC-001 or TRC-SAMPLE-001"
            className="flex-1 rounded-full border border-[#c99738]/50 bg-[#faf7f0] px-5 py-3 font-mono text-sm text-[#11382b] focus:border-[#c99738] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#11382b] px-7 py-3 text-sm font-semibold text-[#e5c158] hover:bg-[#194d3c] transition"
          >
            Verify Passport
          </button>
        </form>

        <div className="mt-8 rounded-2xl border border-[#c99738]/25 bg-[#faf7f0] p-5 text-xs text-[#181a18]/80">
          <p className="font-semibold uppercase tracking-wider text-[#9a6f1f]">Preview Demo Passport</p>
          <p className="mt-1">
            Before the first production batch is cast, you can preview the full customer QR Digital Passport
            layout using{" "}
            <Link
              href="/passport/TRC-SAMPLE-001"
              className="font-mono font-semibold text-[#11382b] underline underline-offset-4"
            >
              TRC-SAMPLE-001
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
