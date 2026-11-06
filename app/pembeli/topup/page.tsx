"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PaymentMethodPicker from "@/components/pembeli/PaymentMethodPicker";
import { useSession } from "@/lib/auth";
import { games, rupiah } from "@/lib/data";
import { createOrder, type PaymentMethod } from "@/lib/orders";

const input = "mt-2 w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none";

export default function TopUpPage() {
  const router = useRouter();
  const { session } = useSession();
  const [gameId, setGameId] = useState(games[0].id);
  const [packIdx, setPackIdx] = useState(1);
  const [playerId, setPlayerId] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("qris");

  const game = games.find((g) => g.id === gameId)!;
  const pack = game.packs[packIdx];
  const ready = playerId.trim().length >= 4;

  function submit() {
    if (!session || !ready) return;
    const order = createOrder({
      user: { name: session.name, email: session.email },
      items: [{ kind: "topup", name: `${game.name} - ${pack.label}`, detail: `${game.idHint}: ${playerId.trim()}`, qty: 1, price: pack.price }],
      method,
    });
    router.push(`/pembeli/pembayaran?inv=${order.invoice}`);
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Top up game</h1>
      <p className="mt-2 text-mute">Pilih game, isi ID akun, lalu bayar. Proses top up berjalan otomatis (simulasi).</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="chamfer bg-panel p-6">
            <h2 className="font-display text-lg font-bold">1. Pilih game</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {games.map((g) => (
                <button key={g.id} onClick={() => { setGameId(g.id); setPackIdx(0); }} aria-pressed={g.id === gameId}
                  className={`chamfer-sm bg-gradient-to-br ${g.tint} px-3 py-5 text-left text-sm font-semibold transition ${g.id === gameId ? "brightness-110" : "opacity-45 hover:opacity-80"}`}>
                  {g.name}
                </button>
              ))}
            </div>
          </section>

          <section className="chamfer bg-panel p-6">
            <h2 className="font-display text-lg font-bold">2. ID akun</h2>
            <label className="mt-4 block text-sm text-mute">{game.idHint}
              <input value={playerId} onChange={(e) => setPlayerId(e.target.value)} placeholder="Masukkan ID akun" className={input} />
            </label>
          </section>

          <section className="chamfer bg-panel p-6">
            <h2 className="font-display text-lg font-bold">3. Nominal {game.currency}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {game.packs.map((p, i) => (
                <button key={p.label} onClick={() => setPackIdx(i)} aria-pressed={i === packIdx}
                  className={`border px-3 py-3 text-left transition ${i === packIdx ? "border-gold bg-gold/10" : "border-line hover:border-mute"}`}>
                  <span className="block text-sm font-semibold">{p.label}</span>
                  <span className="text-xs text-gold">{rupiah(p.price)}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="chamfer bg-panel p-6">
            <h2 className="mb-4 font-display text-lg font-bold">4. Pembayaran</h2>
            <PaymentMethodPicker value={method} onChange={setMethod} />
          </section>
        </div>

        <aside className="chamfer h-fit bg-panel p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-bold">Ringkasan</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-mute">Game</dt><dd>{game.name}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-mute">Nominal</dt><dd>{pack.label}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-mute">ID akun</dt><dd className="truncate">{playerId || "-"}</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt className="font-semibold">Total bayar</dt><dd className="font-display font-bold text-gold">{rupiah(pack.price)}</dd>
            </div>
          </dl>
          <button onClick={submit} disabled={!ready} className="chamfer-sm mt-6 w-full bg-hot py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
            Lanjut bayar
          </button>
          {!ready && <p className="mt-2 text-xs text-mute">Isi ID akun untuk melanjutkan.</p>}
        </aside>
      </div>
    </main>
  );
}
