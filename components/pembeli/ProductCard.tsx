
"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { rupiah, type Product } from "@/lib/data";
import { useStore } from "@/lib/storage";

const PROFILE_KEY = "k7_seller_profiles";

type StoreProfile = {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  logo: string;
};

export default function ProductCard({
  p,
}: {
  p: Product;
}) {
  const [added, setAdded] = useState(false);

  const { value: profiles } = useStore<
    Record<string, StoreProfile>
  >(PROFILE_KEY, {});

  const store = p.sellerEmail
    ? profiles[p.sellerEmail]
    : null;

  function add() {
    addToCart(p);
    setAdded(true);

    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="chamfer group flex flex-col bg-panel transition hover:-translate-y-1">

      {/* GAMBAR / KATEGORI */}
      <div
        className={`relative flex h-40 items-end bg-gradient-to-br ${p.tint} p-4`}
      >
        <span className="font-display text-sm font-semibold text-white/80">
          {p.cat}
        </span>

        {p.tag && (
          <span className="absolute right-3 top-3 bg-gold px-2 py-1 text-xs font-bold text-void">
            {p.tag}
          </span>
        )}
      </div>

      {/* INFORMASI PRODUK */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug">
          {p.name}
        </h3>

        <p className="mt-1 text-sm text-mute">
          {p.desc}
        </p>

        {/* NAMA TOKO */}
        {p.sellerEmail && (
          <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-void text-xs font-bold text-hot">
              {store?.logo ? (
                <img
                  src={store.logo}
                  alt="Logo toko"
                  className="h-full w-full object-cover"
                />
              ) : (
                (store?.name || "T")
                  .charAt(0)
                  .toUpperCase()
              )}
            </div>

            <span className="text-xs text-mute">
              {store?.name || "Seller"}
            </span>
          </div>
        )}

        {/* HARGA DAN KERANJANG */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-display text-xl font-bold text-gold">
            {rupiah(p.price)}
          </span>

          <button
            onClick={add}
            className={`chamfer-sm px-4 py-2 text-sm font-semibold transition ${
              added
                ? "bg-volt text-void"
                : "bg-line group-hover:bg-hot"
            }`}
          >
            {added ? "Ditambahkan" : "Tambah"}
          </button>
        </div>
      </div>
    </article>
  );
}
