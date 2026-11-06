"use client";
import { useRouter } from "next/navigation";
import RoleGuard from "@/components/RoleGuard";
import { logout, useSession } from "@/lib/auth";

// Placeholder. Halaman admin (kelola produk, pesanan, laporan keuangan) dibuat di tahap berikutnya.
export default function AdminPage() {
  const router = useRouter();
  const { session } = useSession();
  return (
    <RoleGuard role="admin">
      <main className="hero-bg grid min-h-screen place-items-center px-5">
        <div className="chamfer bg-panel p-8 text-center">
          <h1 className="font-display text-2xl font-bold">Halo, {session?.name}</h1>
          <p className="mt-2 text-mute">Dashboard admin akan dibuat di tahap berikutnya.</p>
          <button onClick={() => { logout(); router.replace("/login"); }} className="chamfer-sm mt-6 bg-line px-5 py-2 text-sm font-semibold hover:bg-hot">Keluar</button>
        </div>
      </main>
    </RoleGuard>
  );
}
