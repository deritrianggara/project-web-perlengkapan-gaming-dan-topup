
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, logout } from "@/lib/auth";
import { readStore } from "@/lib/storage";

type Product = {
  id: string;
  name: string;
  price: number;
};

export default function SellerPage() {
  const router = useRouter();
  const { session, ready } = useSession();

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!ready) return;

    if (!session || session.role !== "seller") {
      router.replace("/login");
      return;
    }

    setProducts(
      readStore<Product[]>("k7_seller_products", [])
    );

    setOrders(
      readStore<any[]>("k7_seller_orders", [])
    );
  }, [ready, session, router]);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const totalSales = orders.reduce(
    (total, order) =>
      total + Number(order.total ?? order.totalPrice ?? 0),
    0
  );

  if (!ready || !session || session.role !== "seller") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void text-ink">
        Memuat Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void text-ink">

      {/* SIDEBAR DESKTOP */}
      <aside className="fixed left-0 top-0 hidden h-full w-64 flex-col border-r border-line bg-panel p-6 md:flex">

        <h1 className="font-display text-2xl font-bold">
          KELOMPOK7<span className="text-hot">GG</span>
        </h1>

        <p className="mt-2 text-xs text-mute">
          SELLER MANAGEMENT
        </p>

        <div className="mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-mute">
            Menu Utama
          </p>

          <nav className="space-y-2">
            <Link
              href="/seller"
              className="block rounded-lg border border-hot/30 bg-hot/10 px-4 py-3 font-semibold text-hot"
            >
              ▦ Dashboard
            </Link>

            <Link
              href="/seller/products"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ▣ Produk Saya
            </Link>

            <Link
              href="/seller/orders"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ◷ Pesanan
            </Link>

            <Link
              href="/seller/profile"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ◉ Profil Toko
            </Link>
          </nav>
        </div>

        <div className="mt-auto">
          <div className="mb-5 rounded-lg border border-line bg-void p-4">
            <p className="text-sm font-semibold">Seller Panel</p>
            <p className="mt-1 text-xs text-mute">
              Kelola toko dan penjualanmu.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full rounded-lg border border-red-500/30 px-4 py-3 text-left font-semibold text-red-400 hover:bg-red-500/10"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MOBILE NAVBAR */}
      <div className="border-b border-line bg-panel p-4 md:hidden">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-xl font-bold">
            KELOMPOK7<span className="text-hot">GG</span>
          </h1>

          <button
            onClick={handleLogout}
            className="text-sm font-semibold text-red-400"
          >
            Logout
          </button>
        </div>

        <nav className="mt-4 flex gap-4 overflow-x-auto text-sm">
          <Link href="/seller" className="whitespace-nowrap text-hot">
            Dashboard
          </Link>
          <Link href="/seller/products" className="whitespace-nowrap text-mute">
            Produk Saya
          </Link>
          <Link href="/seller/orders" className="whitespace-nowrap text-mute">
            Pesanan
          </Link>
          <Link href="/seller/profile" className="whitespace-nowrap text-mute">
            Profil Toko
          </Link>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <main className="p-5 md:ml-64 md:p-8 lg:p-10">

        {/* HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-hot">
              SELLER MANAGEMENT
            </p>

            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Dashboard
            </h2>

            <p className="mt-2 text-sm text-mute">
              Selamat datang, {session.name}!
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Toko Aktif
          </div>
        </header>

        {/* STATISTIK */}
        <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-xl border border-line bg-panel p-6">
            <p className="text-sm text-mute">Total Produk</p>
            <h3 className="mt-3 font-display text-3xl font-bold">
              {products.length}
            </h3>
            <p className="mt-2 text-xs text-mute">
              Produk yang dikelola
            </p>
          </div>

          <div className="rounded-xl border border-line bg-panel p-6">
            <p className="text-sm text-mute">Pesanan Masuk</p>
            <h3 className="mt-3 font-display text-3xl font-bold">
              {orders.length}
            </h3>
            <p className="mt-2 text-xs text-mute">
              Total pesanan tercatat
            </p>
          </div>

          <div className="rounded-xl border border-line bg-panel p-6 sm:col-span-2 xl:col-span-1">
            <p className="text-sm text-mute">Total Penjualan</p>
            <h3 className="mt-3 font-display text-3xl font-bold text-hot">
              Rp{totalSales.toLocaleString("id-ID")}
            </h3>
            <p className="mt-2 text-xs text-mute">
              Akumulasi nilai pesanan
            </p>
          </div>

        </section>

        {/* AKSES CEPAT */}
        <section className="mt-8">
          <h3 className="font-display text-xl font-bold">
            Akses Cepat
          </h3>

          <p className="mt-1 text-sm text-mute">
            Pilih menu untuk mengelola tokomu.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <Link
              href="/seller/products"
              className="rounded-xl border border-line bg-panel p-6 transition hover:border-hot/50 hover:bg-line"
            >
              <span className="text-3xl">▣</span>
              <h4 className="mt-4 font-semibold">
                Kelola Produk
              </h4>
              <p className="mt-2 text-sm text-mute">
                Tambah, edit, dan hapus produk toko.
              </p>
            </Link>

            <Link
              href="/seller/orders"
              className="rounded-xl border border-line bg-panel p-6 transition hover:border-hot/50 hover:bg-line"
            >
              <span className="text-3xl">◷</span>
              <h4 className="mt-4 font-semibold">
                Kelola Pesanan
              </h4>
              <p className="mt-2 text-sm text-mute">
                Lihat dan kelola pesanan pembeli.
              </p>
            </Link>

            <Link
              href="/seller/profile"
              className="rounded-xl border border-line bg-panel p-6 transition hover:border-hot/50 hover:bg-line"
            >
              <span className="text-3xl">◉</span>
              <h4 className="mt-4 font-semibold">
                Profil Toko
              </h4>
              <p className="mt-2 text-sm text-mute">
                Atur informasi dan identitas toko.
              </p>
            </Link>

          </div>
        </section>

        {/* AKTIVITAS TERBARU */}
        <section className="mt-8 rounded-xl border border-line bg-panel p-6">
          <h3 className="font-display text-xl font-bold">
            Aktivitas Terbaru
          </h3>

          <p className="mt-1 text-sm text-mute">
            Ringkasan aktivitas tokomu.
          </p>

          <div className="mt-6 divide-y divide-line">
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm font-semibold">
                  Produk Terdaftar
                </p>
                <p className="mt-1 text-xs text-mute">
                  Jumlah produk yang tersimpan.
                </p>
              </div>
              <span className="font-bold">{products.length}</span>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm font-semibold">
                  Pesanan Tercatat
                </p>
                <p className="mt-1 text-xs text-mute">
                  Jumlah pesanan yang masuk.
                </p>
              </div>
              <span className="font-bold">{orders.length}</span>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-line pt-6 text-center text-xs text-mute">
          © 2026 KELOMPOK7GG. Seller Management Panel.
        </footer>

      </main>
    </div>
  );
}
