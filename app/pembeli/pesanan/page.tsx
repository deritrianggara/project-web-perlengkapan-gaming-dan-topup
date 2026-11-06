"use client";
import { useState } from "react";
import Link from "next/link";
import StatusBadge from "@/components/pembeli/StatusBadge";
import { useSession } from "@/lib/auth";
import { rupiah } from "@/lib/data";
import { methodLabel, useOrders, type OrderStatus } from "@/lib/orders";

const tabs: { id: "all" | OrderStatus; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "pending", label: "Menunggu bayar" },
  { id: "paid", label: "Lunas" },
  { id: "failed", label: "Gagal" },
];

export default function OrdersPage() {
  const { session } = useSession();
  const { orders, ready } = useOrders();
  const [tab, setTab] = useState<"all" | OrderStatus>("all");
  if (!ready) return null;

  const mine = orders.filter((o) => o.userEmail === session?.email);
  const list = tab === "all" ? mine : mine.filter((o) => o.status === tab);

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Pesanan saya</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} aria-pressed={tab === t.id}
            className={`chamfer-sm px-4 py-2 text-sm font-semibold transition ${tab === t.id ? "bg-hot text-white" : "border border-line bg-panel text-mute hover:text-ink"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-14 text-center">
          <p className="text-mute">Belum ada pesanan.</p>
          <Link href="/pembeli/topup" className="chamfer-sm mt-5 inline-block bg-hot px-7 py-3 font-semibold text-white">Top up sekarang</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {list.map((o) => (
            <li key={o.invoice} className="chamfer bg-panel p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display font-semibold">{o.invoice}</p>
                  <p className="text-xs text-mute">{new Date(o.createdAt).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })} - {methodLabel(o.method)}</p>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <p className="mt-3 text-sm text-mute">
                {o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-gold">{rupiah(o.total)}</span>
                <div className="flex gap-2">
                  {o.status !== "paid" && (
                    <Link href={`/pembeli/pembayaran?inv=${o.invoice}`} className="chamfer-sm bg-hot px-4 py-2 text-sm font-semibold text-white hover:brightness-110">
                      {o.status === "failed" ? "Coba lagi" : "Bayar"}
                    </Link>
                  )}
                  <Link href={`/pembeli/invoice?inv=${o.invoice}`} className="chamfer-sm bg-line px-4 py-2 text-sm font-semibold hover:text-volt">Invoice / struk</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
