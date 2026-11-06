import Link from "next/link";
import RoleGuard from "@/components/RoleGuard";
import BuyerNavbar from "@/components/pembeli/BuyerNavbar";

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="buyer">
      <BuyerNavbar />
      <div className="min-h-[calc(100vh-4rem)]">{children}</div>
      <footer className="no-print border-t border-line/60">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-sm text-mute sm:flex-row">
          <p className="font-display font-bold text-ink">KELOMPOK7<span className="text-hot">GG</span></p>
          <p>Proyek Kelompok. Seluruh pembayaran bersifat simulasi. <Link href="/" className="text-volt hover:underline">Kembali ke landing page</Link></p>
        </div>
      </footer>
    </RoleGuard>
  );
}
