"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSession } from "@/lib/auth";
import { rupiah } from "@/lib/data";
import { methodLabel, statusLabel, useOrders } from "@/lib/orders";

const fmt = (iso: string) => new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

export default function InvoiceView() {
  const inv = useSearchParams().get("inv");
  const { session } = useSession();
  const { orders, ready } = useOrders();
  const [mode, setMode] = useState<"invoice" | "struk">("invoice");

  if (!ready) return null;
  const o = orders.find((x) => x.invoice === inv && x.userEmail === session?.email);
  if (!o) {
    return (
      <main className="mx-auto max-w-lg px-5 py-20 text-center">
        <p className="text-mute">Invoice tidak ditemukan.</p>
        <Link href="/pembeli/pesanan" className="chamfer-sm mt-5 inline-block bg-line px-6 py-3 font-semibold">Lihat pesanan saya</Link>
      </main>
    );
  }

  const tab = (on: boolean) => `chamfer-sm px-5 py-2 text-sm font-semibold ${on ? "bg-hot text-white" : "border border-line bg-panel text-mute hover:text-ink"}`;

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      {/* Ukuran kertas cetak menyesuaikan mode */}
      <style>{mode === "struk" ? "@media print{@page{size:80mm auto;margin:4mm}}" : "@media print{@page{size:A4;margin:14mm}}"}</style>

      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button onClick={() => setMode("invoice")} className={tab(mode === "invoice")}>Invoice</button>
          <button onClick={() => setMode("struk")} className={tab(mode === "struk")}>Struk</button>
        </div>
        <div className="flex gap-2">
          <Link href="/pembeli/pesanan" className="chamfer-sm border border-line bg-panel px-5 py-2 text-sm font-semibold hover:text-volt">Pesanan saya</Link>
          <button onClick={() => window.print()} className="chamfer-sm bg-volt px-5 py-2 text-sm font-semibold text-void">Cetak {mode === "struk" ? "struk" : "invoice"}</button>
        </div>
      </div>

      {mode === "invoice" ? (
        <article className="print-area bg-white p-8 text-slate-900 sm:p-10">
          <header className="flex items-start justify-between border-b-2 border-slate-900 pb-5">
            <div>
              <p className="font-display text-2xl font-bold">KELOMPOK7GG</p>
              <p className="mt-1 text-sm text-slate-600">Top Up Game & Perlengkapan Gaming</p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl font-bold">INVOICE</p>
              <p className="text-sm">{o.invoice}</p>
            </div>
          </header>

          <section className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Ditagihkan kepada</p>
              <p className="mt-1 font-semibold">{o.userName}</p>
              <p>{o.userEmail}</p>
              {o.address && <p className="mt-2 text-slate-600">{o.recipient} ({o.phone})<br />{o.address}</p>}
            </div>
            <div className="sm:text-right">
              <p><span className="text-slate-500">Tanggal:</span> {fmt(o.createdAt)}</p>
              <p><span className="text-slate-500">Metode:</span> {methodLabel(o.method)}</p>
              <p><span className="text-slate-500">Status:</span> <strong>{statusLabel[o.status]}</strong></p>
              {o.paidAt && <p><span className="text-slate-500">Dibayar:</span> {fmt(o.paidAt)}</p>}
            </div>
          </section>

          <table className="mt-8 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-xs uppercase text-slate-500">
                <th className="py-2 font-semibold">Item</th><th className="py-2 text-right font-semibold">Qty</th>
                <th className="py-2 text-right font-semibold">Harga</th><th className="py-2 text-right font-semibold">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {o.items.map((i, idx) => (
                <tr key={idx} className="border-b border-slate-200">
                  <td className="py-3">{i.name}{i.detail && <span className="block text-xs text-slate-500">{i.detail}</span>}</td>
                  <td className="py-3 text-right">{i.qty}</td>
                  <td className="py-3 text-right">{rupiah(i.price)}</td>
                  <td className="py-3 text-right">{rupiah(i.price * i.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="ml-auto mt-6 w-full max-w-xs space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupiah(o.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Ongkir</dt><dd>{rupiah(o.shipping)}</dd></div>
            <div className="flex justify-between border-t border-slate-900 pt-2 text-base font-bold"><dt>Total</dt><dd>{rupiah(o.total)}</dd></div>
          </dl>

          <footer className="mt-10 border-t border-slate-200 pt-4 text-xs text-slate-500">
            Dokumen ini dibuat otomatis oleh sistem. Pembayaran bersifat simulasi (proyek kelompok).
          </footer>
        </article>
      ) : (
        <article className="print-area mx-auto w-full max-w-[320px] bg-white p-5 font-mono text-[12px] leading-relaxed text-slate-900">
          <div className="text-center">
            <p className="text-base font-bold">KELOMPOK7GG</p>
            <p>Top Up Game & Gaming Gear</p>
          </div>
          <hr className="my-3 border-dashed border-slate-400" />
          <p>No   : {o.invoice}</p>
          <p>Tgl  : {fmt(o.createdAt)}</p>
          <p>Nama : {o.userName}</p>
          <p>Bayar: {methodLabel(o.method)}</p>
          <hr className="my-3 border-dashed border-slate-400" />
          {o.items.map((i, idx) => (
            <div key={idx} className="mb-2">
              <p>{i.name}</p>
              {i.detail && <p className="text-slate-500">{i.detail}</p>}
              <p className="flex justify-between"><span>{i.qty} x {rupiah(i.price)}</span><span>{rupiah(i.qty * i.price)}</span></p>
            </div>
          ))}
          <hr className="my-3 border-dashed border-slate-400" />
          <p className="flex justify-between"><span>Subtotal</span><span>{rupiah(o.subtotal)}</span></p>
          <p className="flex justify-between"><span>Ongkir</span><span>{rupiah(o.shipping)}</span></p>
          <p className="mt-1 flex justify-between text-sm font-bold"><span>TOTAL</span><span>{rupiah(o.total)}</span></p>
          <hr className="my-3 border-dashed border-slate-400" />
          <p className="text-center font-bold">{statusLabel[o.status].toUpperCase()}</p>
          <p className="mt-2 text-center">Terima kasih sudah berbelanja!</p>
        </article>
      )}
    </main>
  );
}
