"use client";
import Link from "next/link";
import { removeFromCart, setQty, useCart } from "@/lib/cart";
import { rupiah } from "@/lib/data";
import { SHIPPING_FLAT } from "@/lib/orders";

export default function CartPage() {
  const { items, ready, subtotal } = useCart();
  if (!ready) return null;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Keranjang</h1>

      {items.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-mute">Keranjang masih kosong.</p>
          <Link href="/pembeli/produk" className="chamfer-sm mt-5 inline-block bg-hot px-7 py-3 font-semibold text-white hover:brightness-110">Belanja sekarang</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <ul className="space-y-4">
            {items.map((i) => (
              <li key={i.id} className="chamfer flex gap-4 bg-panel p-4">
                <div className={`h-20 w-20 shrink-0 bg-gradient-to-br ${i.tint}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="text-xs text-mute">{i.cat}</p>
                      <h2 className="font-display font-semibold leading-snug">{i.name}</h2>
                    </div>
                    <button onClick={() => removeFromCart(i.id)} className="text-sm text-mute hover:text-hot">Hapus</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-line">
                      <button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Kurangi" className="h-8 w-8 hover:bg-line">-</button>
                      <span className="w-8 text-center text-sm" aria-live="polite">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} aria-label="Tambah" className="h-8 w-8 hover:bg-line">+</button>
                    </div>
                    <span className="font-display font-bold text-gold">{rupiah(i.price * i.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="chamfer h-fit bg-panel p-6">
            <h2 className="font-display text-lg font-bold">Ringkasan</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-mute">Subtotal</dt><dd>{rupiah(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Ongkir (flat)</dt><dd>{rupiah(SHIPPING_FLAT)}</dd></div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-semibold">Total</dt><dd className="font-display font-bold text-gold">{rupiah(subtotal + SHIPPING_FLAT)}</dd>
              </div>
            </dl>
            <Link href="/pembeli/checkout" className="chamfer-sm mt-6 block bg-hot py-3 text-center font-semibold text-white hover:brightness-110">Lanjut ke checkout</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
