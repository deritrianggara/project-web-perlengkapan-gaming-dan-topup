"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/pembeli/ProductCard";
import { categories, products } from "@/lib/data";

export default function ProdukList() {
  const kategori = useSearchParams().get("kategori") ?? "semua";
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"default" | "murah" | "mahal">("default");

  const active = categories.find((c) => c.slug === kategori);
  let list = products.filter((p) => (!active || p.slug === active.slug) && p.name.toLowerCase().includes(q.toLowerCase()));
  if (sort === "murah") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "mahal") list = [...list].sort((a, b) => b.price - a.price);

  const pill = (on: boolean) =>
    `chamfer-sm px-4 py-2 text-sm font-semibold transition ${on ? "bg-hot text-white" : "border border-line bg-panel text-mute hover:text-ink"}`;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">{active ? active.label : "Semua perlengkapan gaming"}</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/pembeli/produk" className={pill(!active)}>Semua</Link>
        {categories.map((c) => <Link key={c.slug} href={`/pembeli/produk?kategori=${c.slug}`} className={pill(active?.slug === c.slug)}>{c.label}</Link>)}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari produk" aria-label="Cari produk"
          className="w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none sm:max-w-xs" />
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Urutkan"
          className="border border-line bg-void px-4 py-3 text-ink focus:border-volt focus:outline-none">
          <option value="default">Urutan awal</option>
          <option value="murah">Harga terendah</option>
          <option value="mahal">Harga tertinggi</option>
        </select>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-mute">Tidak ada produk yang cocok.</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
    </main>
  );
}
