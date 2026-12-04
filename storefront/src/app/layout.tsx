import type { Metadata } from "next";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "NeuClimate | Recycled Gold & Zero-Mining Fine Jewellery — Kolkata",
  description:
    "Transforming today for a new climate. Handcrafted 18K & 22K Made-to-Order fine jewellery in 100% verified recycled gold and certified lab-grown diamonds in Kolkata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0d141a]">
        {/* Sticky Header echoing neuclimate.com */}
        <header className="sticky top-0 z-40 bg-black text-white shadow-sm">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="flex items-center gap-3 group">
              {/* Signature NeuClimate Twin-Leaf Emblem */}
              <svg viewBox="0 0 40 36" className="h-9 w-10 text-white shrink-0" fill="currentColor">
                <path d="M16.5 3C10 9.5 7 17.5 10.5 26c3.5-2.5 8-9.5 6-23Z" />
                <path d="M19 11c5 1 11 5.5 13 13-5.5 2-11.5-.5-13-13Z" fillOpacity="0.88" />
                <path d="M13 28c6-2 13-1 19 3-7 2-14 1-19-3Z" fill="#e5c158" />
              </svg>
              <div>
                <span className="block text-xl font-bold tracking-tight text-white">
                  NeuClimate
                </span>
                <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-white/75">
                  Transforming Today for a New Climate
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-white">
              <Link href="/" className="hover:underline underline-offset-8 decoration-[#e5c158] transition">
                Home
              </Link>
              <Link href="/#collections" className="hover:underline underline-offset-8 decoration-[#e5c158] transition">
                18K &amp; 22K Catalog
              </Link>
              <Link href="/#circular-craft" className="hover:underline underline-offset-8 decoration-[#e5c158] transition">
                Circular Gold
              </Link>
              <Link href="/passport" className="hover:underline underline-offset-8 decoration-[#e5c158] transition">
                QR Passport
              </Link>
              <Link href="/guarantee" className="hover:underline underline-offset-8 decoration-[#e5c158] transition">
                Exchange &amp; Buyback
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/#kolkata-salon"
                className="rounded-full bg-[#21272e] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#2c343d] transition"
              >
                Kolkata Salon
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {/* Footer matching neuclimate.com clean dark-on-light / midnight structure */}
        <footer className="border-t border-[#dbdbdb] bg-[#f1f1f1] text-[#0d141a]">
          <div className="mx-auto grid max-w-[1224px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
            <div>
              <p className="text-lg font-bold text-black">NeuClimate Jewellery</p>
              <p className="mt-3 text-sm leading-relaxed text-[#56585e]">
                100% verified recycled 14K, 18K &amp; 22K gold and certified lab-grown diamonds,
                crafted to order by master karigars in Kolkata.
              </p>
              <p className="mt-3 font-mono text-xs text-[#9a6f1f]">
                neuclimate.com · Kolkata, West Bengal
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-black">Compliance &amp; Provenance</p>
              <ul className="mt-3 space-y-2 text-sm text-[#56585e]">
                <li>BIS HUID Hallmarked (585 / 750 / 916)</li>
                <li>IGI / SGL Lab-Grown Diamond Certificates</li>
                <li>100% Lifetime Exchange &amp; 80% Buyback</li>
                <li>3% GST Transparent INR Pricing</li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-black">Verify &amp; Connect</p>
              <p className="mt-3 text-sm text-[#56585e]">
                Every piece includes a physical authenticity card and scannable QR Digital Passport.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/passport/TRC-SAMPLE-001"
                  className="rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white hover:bg-[#1d1e20] transition"
                >
                  Sample QR Passport
                </Link>
                <Link
                  href="/guarantee"
                  className="rounded-full bg-white px-6 py-2.5 text-xs font-medium text-[#0d141a] hover:bg-[#dbdbdb] transition"
                >
                  Policies &amp; Terms
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-[#dbdbdb] py-5 text-center text-xs text-[#56585e]">
            © {new Date().getFullYear()} NeuClimate (`neuclimate.com`) · Transforming Today for a New Climate
          </div>
        </footer>

        {/* Floating WhatsApp Clienteling FAB echoing neuclimate.com */}
        <Link
          href="/#kolkata-salon"
          aria-label="Kolkata WhatsApp Clienteling"
          className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.12c-.24.67-1.38 1.28-1.91 1.36-.49.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.37.26-.29.57-.36.76-.36.19 0 .38.01.54.01.17 0 .41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.1 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.36Z" />
          </svg>
        </Link>
      </body>
    </html>
  );
}
