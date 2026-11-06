"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import FakeQr from "@/components/pembeli/FakeQr";
import { useSession } from "@/lib/auth";
import { rupiah } from "@/lib/data";
import { methodLabel, updateOrder, useOrders } from "@/lib/orders";

const wallets = ["GoPay", "OVO", "DANA", "ShopeePay"];

/** Halaman "payment gateway" tiruan. Tidak ada uang sungguhan: pembeli sendiri yang menekan hasil pembayaran. */
export default function PembayaranView() {
  const inv = useSearchParams().get("inv");
  const router = useRouter();
  const { session } = useSession();
  const { orders, ready } = useOrders();
  const [busy, setBusy] = useState(false);
  const [wallet, setWallet] = useState(wallets[0]);

  if (!ready) return null;
  const order = orders.find((o) => o.invoice === inv && o.userEmail === session?.email);

  if (!order) {
    return (
      <main className="mx-auto max-w-lg px-5 py-20 text-center">
        <p className="text-mute">Pesanan tidak ditemukan.</p>
        <Link href="/pembeli/pesanan" className="chamfer-sm mt-5 inline-block bg-line px-6 py-3 font-semibold">Lihat pesanan saya</Link>
      </main>
    );
  }

  function settle(status: "paid" | "failed") {
    if (!order) return;
    setBusy(true);
    setTimeout(() => {
      updateOrder(order.invoice, { status, paidAt: status === "paid" ? new Date().toISOString() : undefined });
      setBusy(false);
      if (status === "paid") router.push(`/pembeli/invoice?inv=${order.invoice}`);
    }, 1500);
  }

  const card = "chamfer bg-gradient-to-br from-volt via-line to-hot p-px";

  return (
    <main className="mx-auto max-w-lg px-5 py-12">
      <div className={card}>
        <div className="chamfer bg-panel p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-xl font-bold">Pembayaran</h1>
            <span className="bg-gold px-2 py-1 text-xs font-bold text-void">MODE SIMULASI</span>
          </div>
          <p className="mt-1 text-sm text-mute">{order.invoice} - {methodLabel(order.method)}</p>
          <p className="mt-5 text-xs text-mute">Total bayar</p>
          <p className="font-display text-3xl font-bold text-gold">{rupiah(order.total)}</p>

          {order.status === "paid" ? (
            <div role="status" className="mt-6 text-center">
              <p className="font-display text-xl font-bold text-volt">Pembayaran berhasil</p>
              <Link href={`/pembeli/invoice?inv=${order.invoice}`} className="chamfer-sm mt-5 inline-block bg-volt px-6 py-3 font-semibold text-void">Lihat invoice dan struk</Link>
            </div>
          ) : order.status === "failed" ? (
            <div role="alert" className="mt-6 text-center">
              <p className="font-display text-xl font-bold text-hot">Pembayaran gagal</p>
              <button onClick={() => updateOrder(order.invoice, { status: "pending" })} className="chamfer-sm mt-5 bg-hot px-6 py-3 font-semibold text-white">Coba bayar lagi</button>
            </div>
          ) : (
            <>
              <div className="mt-6 border-t border-line pt-6">
                {order.method === "qris" && (
                  <div className="flex flex-col items-center">
                    <FakeQr seed={order.invoice} />
                    <p className="mt-3 text-center text-sm text-mute">Scan QR ini lewat aplikasi pembayaran apa pun. QR ini hanya tampilan.</p>
                  </div>
                )}
                {order.method === "ewallet" && (
                  <fieldset>
                    <legend className="mb-2 text-sm text-mute">Pilih e-wallet (saldo dummy Rp 5.000.000)</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {wallets.map((w) => (
                        <button key={w} onClick={() => setWallet(w)} aria-pressed={w === wallet}
                          className={`border px-3 py-3 text-sm font-semibold transition ${w === wallet ? "border-volt bg-volt/10" : "border-line hover:border-mute"}`}>{w}</button>
                      ))}
                    </div>
                  </fieldset>
                )}
                {order.method === "cash" && (
                  <div className="text-center">
                    <p className="text-sm text-mute">Tunjukkan kode ini ke kasir:</p>
                    <p className="mt-2 font-display text-3xl font-bold tracking-widest">K7-{order.invoice.slice(-4)}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 grid gap-3">
                <button onClick={() => settle("paid")} disabled={busy}
                  className="chamfer-sm bg-hot py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-50">
                  {busy ? "Memproses..." : "Simulasikan bayar berhasil"}
                </button>
                <button onClick={() => settle("failed")} disabled={busy} className="chamfer-sm border border-line py-3 font-semibold text-mute hover:text-ink disabled:opacity-50">
                  Simulasikan bayar gagal
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
