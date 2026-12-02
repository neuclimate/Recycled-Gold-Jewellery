import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "NeuClimate | 100% Recycled Gold & Zero-Mining Fine Jewellery — Kolkata",
  description:
    "Handcrafted 18K & 22K Made-to-Order fine jewellery in 100% verified recycled gold and certified lab-grown diamonds. BIS HUID hallmarked with scannable QR digital provenance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf7f0] text-[#181a18]">
        <div className="bg-[#11382b] text-[#faf7f0] text-xs py-2 px-4 text-center tracking-wide">
          <span className="text-[#e5c158] font-medium">100% Verified Recycled Gold</span>
          {" · "}BIS HUID Hallmarked (750 / 916)
          {" · "}Made-to-Order in Kolkata (10–14 Day SLA)
          {" · "}3% GST Transparent Pricing
        </div>

        <header className="sticky top-0 z-30 border-b border-[#c99738]/25 bg-[#faf7f0]/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c99738]/50 bg-[#11382b] text-[#e5c158] shadow-sm transition group-hover:border-[#c99738]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 3a9 9 0 1 0 9 9" strokeLinecap="round" />
                  <path d="M12 7c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5" strokeLinecap="round" />
                  <path d="M15 4c2.5 0 5 1.8 5 5-2.6 0-5-1.8-5-5Z" fill="currentColor" fillOpacity="0.25" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-[#11382b]">
                  Neu<span className="text-[#9a6f1f]">Climate</span>
                </span>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f]">
                  Circular Gold Atelier · Kolkata
                </p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#11382b]">
              <Link href="/#collections" className="hover:text-[#9a6f1f] transition">
                18K &amp; 22K MTO Catalog
              </Link>
              <Link href="/#circular-craft" className="hover:text-[#9a6f1f] transition">
                Circular Provenance
              </Link>
              <Link href="/passport" className="hover:text-[#9a6f1f] transition">
                QR Passport Verify
              </Link>
              <Link href="/guarantee" className="hover:text-[#9a6f1f] transition">
                Exchange &amp; Buyback
              </Link>
              <Link
                href="/#kolkata-salon"
                className="rounded-full border border-[#c99738] bg-[#11382b] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#e5c158] hover:bg-[#194d3c] transition"
              >
                Kolkata Salon
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[#c99738]/30 bg-[#11382b] text-[#faf7f0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#e5c158]">NeuClimate</p>
              <p className="mt-2 text-sm text-[#d8e4dc] leading-relaxed">
                Zero-newly-mined fine jewellery crafted exclusively from verified recycled gold and
                certified lab-grown stones by master karigars in Kolkata.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e5c158]">
                Guarantees &amp; Compliance
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#d8e4dc]">
                <li>BIS HUID Hallmarking (18K / 750 &amp; 22K / 916)</li>
                <li>IGI / SGL Lab-Grown Stone Certification</li>
                <li>Physical Authenticity Card + QR Digital Passport</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e5c158]">
                Kolkata Private Salon &amp; Clienteling
              </p>
              <p className="mt-3 text-sm text-[#d8e4dc]">
                By appointment in Kolkata · Pan-India insured shipping
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/passport/TRC-SAMPLE-001"
                  className="rounded-full border border-[#e5c158]/50 px-4 py-1.5 text-xs font-medium text-[#e5c158] hover:bg-[#e5c158]/10 transition"
                >
                  Inspect Sample QR Passport
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 py-4 text-center text-xs text-[#d8e4dc]/75">
            © {new Date().getFullYear()} NeuClimate (`neuclimate.com`) · Kolkata, India · 3% GST Compliant
          </div>
        </footer>
      </body>
    </html>
  );
}
