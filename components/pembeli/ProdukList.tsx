
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/pembeli/ProductCard";
import {
  categories,
  products,
  type Product,
} from "@/lib/data";
import { useStore } from "@/lib/storage";

const STORAGE_KEY = "k7_seller_products";
const PROFILE_KEY = "k7_seller_profiles";

type StoreProfile = {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  logo: string;
};

export default function ProdukList() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const kategori = searchParams.get("kategori") ?? "semua";
  const selectedStore = searchParams.get("toko") ?? "semua";

  const {
    value: sellerProducts,
    ready: productsReady,
  } = useStore<Product[]>(STORAGE_KEY, []);

  const {
    value: profiles,
    ready: profilesReady,
  } = useStore<Record<string, StoreProfile>>(
    PROFILE_KEY,
    {}
  );

  const [q, setQ] = useState("");
  const [sort, setSort] = useState<
    "default" | "murah" | "mahal"
  >("default");

  const active = categories.find(
    (c) => c.slug === kategori
  );

  // Gabungkan produk bawaan dan produk seller.
  const allProducts = [
    ...products,
    ...sellerProducts.filter(
      (p) => Boolean(p.sellerEmail)
    ),
  ];

  // Ambil daftar toko yang memiliki produk.
  const stores = Array.from(
    new Set(
      sellerProducts
        .filter((p) => p.sellerEmail)
        .map((p) => p.sellerEmail!)
    )
  );

  // Filter kategori, toko, dan pencarian.
  let list = allProducts.filter((p) => {
    const matchCategory =
      !active || p.slug === active.slug;

    const matchStore =
      selectedStore === "semua" ||
      p.sellerEmail === selectedStore;

    const matchSearch =
      p.name.toLowerCase().includes(q.toLowerCase());

    return matchCategory && matchStore && matchSearch;
  });

  if (sort === "murah") {
    list = [...list].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "mahal") {
    list = [...list].sort(
      (a, b) => b.price - a.price
    );
  }

  const changeStore = (email: string) => {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (email === "semua") {
      params.delete("toko");
    } else {
      params.set("toko", email);
    }

    const query = params.toString();

    router.push(
      query ? `/pembeli/produk?${query}` : "/pembeli/produk"
    );
  };

  const pill = (on: boolean) =>
    `chamfer-sm px-4 py-2 text-sm font-semibold transition ${
      on
        ? "bg-hot text-white"
        : "border border-line bg-panel text-mute hover:text-ink"
    }`;

  if (!productsReady || !profilesReady) {
    return (
      <p className="px-5 py-20 text-center text-mute">
        Memuat produk...
      </p>
    );
  }

  const selectedProfile =
    selectedStore !== "semua"
      ? profiles[selectedStore]
      : null;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">

      {/* HEADER */}
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        {active
          ? active.label
          : "Semua perlengkapan gaming"}
      </h1>

      <p className="mt-2 text-sm text-mute">
        Temukan perlengkapan gaming dari berbagai toko.
      </p>

      {/* FILTER KATEGORI */}
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/pembeli/produk"
          className={pill(!active)}
        >
          Semua
        </Link>

        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/pembeli/produk?kategori=${c.slug}`}
            className={pill(active?.slug === c.slug)}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {/* FILTER TOKO */}
      <div className="mt-7 max-w-md">
        <label className="text-sm font-semibold text-mute">
          Pilih Toko
        </label>

        <select
          value={selectedStore}
          onChange={(e) => changeStore(e.target.value)}
          className="mt-2 w-full border border-line bg-void px-4 py-3 text-ink outline-none focus:border-volt"
        >
          <option value="semua">Semua Toko</option>

          {stores.map((email) => (
            <option key={email} value={email}>
              {profiles[email]?.name || email}
            </option>
          ))}
        </select>
      </div>

      {/* INFORMASI TOKO TERPILIH */}
      {selectedStore !== "semua" && (
        <section className="mt-6 rounded-xl border border-line bg-panel p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-void text-2xl font-bold text-hot">
              {selectedProfile?.logo ? (
                <img
                  src={selectedProfile.logo}
                  alt="Logo toko"
                  className="h-full w-full object-cover"
                />
              ) : (
                (selectedProfile?.name || "T")
                  .charAt(0)
                  .toUpperCase()
              )}
            </div>

            <div>
              <h2 className="font-display text-xl font-bold">
                {selectedProfile?.name || "Nama Toko"}
              </h2>

              <p className="mt-1 text-sm text-mute">
                {selectedProfile?.description ||
                  "Belum ada deskripsi toko."}
              </p>

              <p className="mt-2 text-xs text-mute">
                {selectedStore}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* PENCARIAN DAN SORTING */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari produk"
          aria-label="Cari produk"
          className="w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none sm:max-w-xs"
        />

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value as typeof sort)
          }
          aria-label="Urutkan"
          className="border border-line bg-void px-4 py-3 text-ink focus:border-volt focus:outline-none"
        >
          <option value="default">Urutan awal</option>
          <option value="murah">Harga terendah</option>
          <option value="mahal">Harga tertinggi</option>
        </select>
      </div>

      {/* DAFTAR PRODUK */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold">
          Daftar Produk
        </h2>

        <span className="text-sm text-mute">
          {list.length} produk
        </span>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-mute">
          Tidak ada produk yang cocok.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={`${p.sellerEmail || "default"}-${p.id}`} p={p} />
          ))}
        </div>
      )}
    </main>
  );
}
