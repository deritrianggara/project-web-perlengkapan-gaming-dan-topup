import type { Metadata } from "next";
import { Chakra_Petch, Barlow } from "next/font/google";
import "./globals.css";

const display = Chakra_Petch({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--nf-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--nf-body" });

export const metadata: Metadata = {
  title: "Kelompok7 — Top Up Game & Gaming Gear",
  description: "Top up game instan dan perlengkapan gaming pilihan. Bayar pakai QRIS, tunai, atau e-wallet.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
