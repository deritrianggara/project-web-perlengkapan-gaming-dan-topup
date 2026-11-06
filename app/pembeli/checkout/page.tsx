"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PaymentMethodPicker from "@/components/pembeli/PaymentMethodPicker";
import { useSession } from "@/lib/auth";
import { clearCart, useCart } from "@/lib/cart";
import { rupiah } from "@/lib/data";
import { SHIPPING_FLAT, createOrder, type PaymentMethod } from "@/lib/orders";

const input = "mt-2 w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none";

export default function CheckoutPage() {
  const router = useRouter();
  const { session } = useSession();
  const { items, ready, subtotal } = useCart();
  const [recipient, setRecipient] = useState(session?.name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("qris");

  if (!ready) return null;
  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-6xl px-5 py-20 text-center">
        <p className="text-mute">Tidak ada barang untuk di-checkout.</p>
        <Link href="/pembeli/produk" className="chamfer-sm mt-5 inline-block bg-hot px-7 py-3 font-semibold text-white">Belanja sekarang</Link>
      </main>
    );
  }

  const valid = recipient.trim().length >= 3 && phone.replace(/\D/g, "").length >= 9 && address.trim().length >= 10;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!session || !valid) return;
    const order = createOrder({
      user: { name: session.name, email: session.email },
      items: items.map((i) => ({ kind: "product" as const, name: i.name, qty: i.qty, price: i.price })),
      method, recipient: recipient.trim(), phone: phone.trim(), address: address.trim(),
    });
    clearCart();
    router.push(`/pembeli/pembayaran?inv=${order.invoice}`);
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Checkout</h1>
      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="chamfer bg-panel p-6">
            <h2 className="font-display text-lg font-bold">Alamat pengiriman</h2>
            <label className="mt-4 block text-sm text-mute">Nama penerima
              <input value={recipient} onChange={(e) => setRecipient(e.target.value)} className={input} placeholder="Nama penerima" />
            </label>
            <label className="mt-4 block text-sm text-mute">Nomor HP
              <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" className={input} placeholder="08xxxxxxxxxx" />
            </label>
            <label className="mt-4 block text-sm text-mute">Alamat lengkap
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={3} className={input} placeholder="Jalan, nomor, kelurahan, kota" />
            </label>
          </section>
          <section className="chamfer bg-panel p-6"><PaymentMethodPicker value={method} onChange={setMethod} /></section>
        </div>

        <aside className="chamfer h-fit bg-panel p-6">
          <h2 className="font-display text-lg font-bold">Pesanan kamu</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3"><span className="text-mute">{i.qty}x {i.name}</span><span>{rupiah(i.qty * i.price)}</span></li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-mute">Subtotal</dt><dd>{rupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-mute">Ongkir</dt><dd>{rupiah(SHIPPING_FLAT)}</dd></div>
            <div className="flex justify-between pt-2 text-base"><dt className="font-semibold">Total bayar</dt><dd className="font-display font-bold text-gold">{rupiah(subtotal + SHIPPING_FLAT)}</dd></div>
          </dl>
          <button type="submit" disabled={!valid} className="chamfer-sm mt-6 w-full bg-hot py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
            Buat pesanan
          </button>
          {!valid && <p className="mt-2 text-xs text-mute">Lengkapi nama, nomor HP, dan alamat.</p>}
        </aside>
      </form>
    </main>
  );
}
