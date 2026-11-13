
"use client";

import Link from "next/link";
import ProductCard from "@/components/pembeli/ProductCard";
import { useSession } from "@/lib/auth";
import {
  categories,
  games,
  products,
  type Product,
} from "@/lib/data";
import { useStore } from "@/lib/storage";

const STORAGE_KEY = "k7_seller_products";

export default function BuyerHome() {
  const { session } = useSession();

  const {
    value: sellerProducts,
    ready,
  } = useStore<Product[]>(STORAGE_KEY, []);

  const allProducts = [
    ...products,
    ...sellerProducts.filter(
      (p) => Boolean(p.sellerEmail)
    ),
  ];

  const featuredProducts = ready
    ? allProducts.slice(0, 6)
    : products.slice(0, 6);

  return (
    <main>
      {/* HERO */}
      <section className="hero-bg">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:py-20">
          <p className="text-sm font-medium text-volt">
            Halo, {session?.name}
          </p>

          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.1] sm:text-5xl">
            Mau top up atau upgrade setup hari ini?
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/pembeli/topup"
              className="chamfer-sm bg-hot px-7 py-3 font-semibold text-white hover:brightness-110"
            >
              Top up game
            </Link>

            <Link
              href="/pembeli/produk"
              className="chamfer-sm border border-line bg-panel px-7 py-3 font-semibold hover:text-volt"
            >
              Belanja gear
            </Link>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Kategori
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/pembeli/produk?kategori=${c.slug}`}
              className="chamfer-sm border border-line bg-panel px-4 py-5 text-center font-display font-semibold transition hover:border-volt hover:text-volt"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* TOP UP GAME */}
      <section className="border-y border-line/60 bg-panel/40">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Top up game
            </h2>

            <Link
              href="/pembeli/topup"
              className="text-sm font-medium text-volt hover:underline"
            >
              Mulai top up
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {games.map((g) => (
              <Link
                key={g.id}
                href="/pembeli/topup"
                className={`chamfer bg-gradient-to-br ${g.tint} p-5 transition hover:-translate-y-1`}
              >
                <p className="font-display text-lg font-semibold">
                  {g.name}
                </p>

                <p className="mt-6 text-sm text-white/80">
                  Mulai {g.packs[0].label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUK PILIHAN */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Produk pilihan
          </h2>

          <Link
            href="/pembeli/produk"
            className="text-sm font-medium text-volt hover:underline"
          >
            Semua produk
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((p) => (
            <ProductCard
              key={`${p.sellerEmail || "default"}-${p.id}`}
              p={p}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
