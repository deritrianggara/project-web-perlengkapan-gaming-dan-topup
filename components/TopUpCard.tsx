"use client";
import { useMemo, useState } from "react";
import { games, rupiah } from "@/lib/data";

const methods = [
  { id: "qris", label: "QRIS", note: "Scan, dummy" },
  { id: "cash", label: "Tunai", note: "Bayar di kasir" },
  { id: "ewallet", label: "E-Wallet", note: "Saldo dummy" },
];

export default function TopUpCard() {
  const [gameId, setGameId] = useState(games[0].id);
  const [packIdx, setPackIdx] = useState(1);
  const [playerId, setPlayerId] = useState("");
  const [method, setMethod] = useState("qris");
  const [invoice, setInvoice] = useState<string | null>(null);

  const game = useMemo(() => games.find((g) => g.id === gameId)!, [gameId]);
  const pack = game.packs[packIdx];
  const ready = playerId.trim().length >= 4;

  function pay() {
    // TODO: ganti dengan POST /api/orders lalu redirect ke halaman invoice
    setInvoice(`INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  return (
    <div className="chamfer bg-gradient-to-br from-volt via-line to-hot p-px">
      <div className="chamfer bg-panel p-6 sm:p-7">
        {invoice ? (
          <div role="status" className="py-6 text-center">
            <p className="font-display text-2xl font-bold text-volt">Pembayaran berhasil</p>
            <p className="mt-2 text-mute">{pack.label} untuk {game.name} sedang diproses.</p>
            <p className="mt-5 font-display text-lg">{invoice}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button className="chamfer-sm bg-volt px-5 py-2 text-sm font-semibold text-void">Cetak struk</button>
              <button onClick={() => setInvoice(null)} className="chamfer-sm bg-line px-5 py-2 text-sm font-semibold">Top up lagi</button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="font-display text-xl font-bold">Top up sekarang</h2>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm text-mute">Pilih game</legend>
              <div className="grid grid-cols-2 gap-2">
                {games.map((g) => (
                  <button key={g.id} onClick={() => { setGameId(g.id); setPackIdx(0); }} aria-pressed={g.id === gameId}
                    className={`chamfer-sm bg-gradient-to-br ${g.tint} px-3 py-3 text-left text-sm font-semibold transition ${g.id === gameId ? "brightness-110" : "opacity-45 hover:opacity-80"}`}>
                    {g.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-5 block text-sm text-mute">
              {game.idHint}
              <input value={playerId} onChange={(e) => setPlayerId(e.target.value)} placeholder="Masukkan ID akun"
                className="mt-2 w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none" />
            </label>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm text-mute">Nominal {game.currency}</legend>
              <div className="grid grid-cols-2 gap-2">
                {game.packs.map((p, i) => (
                  <button key={p.label} onClick={() => setPackIdx(i)} aria-pressed={i === packIdx}
                    className={`border px-3 py-2 text-left transition ${i === packIdx ? "border-gold bg-gold/10" : "border-line hover:border-mute"}`}>
                    <span className="block text-sm font-semibold">{p.label}</span>
                    <span className="text-xs text-gold">{rupiah(p.price)}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm text-mute">Metode pembayaran</legend>
              <div className="grid grid-cols-3 gap-2">
                {methods.map((m) => (
                  <button key={m.id} onClick={() => setMethod(m.id)} aria-pressed={m.id === method}
                    className={`border px-2 py-2 text-center transition ${m.id === method ? "border-volt bg-volt/10" : "border-line hover:border-mute"}`}>
                    <span className="block text-sm font-semibold">{m.label}</span>
                    <span className="text-[11px] text-mute">{m.note}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
              <div>
                <p className="text-xs text-mute">Total bayar</p>
                <p className="font-display text-2xl font-bold text-gold">{rupiah(pack.price)}</p>
              </div>
              <button onClick={pay} disabled={!ready}
                className="chamfer-sm bg-hot px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                Bayar sekarang
              </button>
            </div>
            {!ready && <p className="mt-2 text-xs text-mute">Isi ID akun untuk melanjutkan.</p>}
          </>
        )}
      </div>
    </div>
  );
}
