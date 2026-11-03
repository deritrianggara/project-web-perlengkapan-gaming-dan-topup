import Navbar from "@/components/Navbar";
import TopUpCard from "@/components/TopUpCard";
import { games, products, rupiah } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="hero-bg">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
                Top up masuk dalam hitungan detik. Gear datang ke rumah.
              </h1>
              <p className="mt-6 max-w-lg text-lg text-mute">
                Isi diamond dan VP game favoritmu, lalu lengkapi setup dengan keyboard, mouse, dan headset pilihan.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#topup" className="chamfer-sm bg-hot px-7 py-3 font-semibold text-white hover:brightness-110">Top up game</a>
                <a href="#produk" className="chamfer-sm border border-line bg-panel px-7 py-3 font-semibold hover:text-volt">Lihat produk</a>
              </div>
              <dl className="mt-12 flex gap-10">
                {[["< 1 mnt", "Proses top up"], ["24/7", "Layanan aktif"], ["3 metode", "Pembayaran"]].map(([v, l]) => (
                  <div key={l}><dt className="font-display text-2xl font-bold text-volt">{v}</dt><dd className="text-sm text-mute">{l}</dd></div>
                ))}
              </dl>
            </div>
            <div id="topup" className="scroll-mt-24"><TopUpCard /></div>
          </div>
        </section>

        {/* GAME TERSEDIA */}
        <section className="border-y border-line/60 bg-panel/40">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-6">
            <p className="font-display font-semibold">Game tersedia</p>
            {games.map((g) => <span key={g.id} className="text-mute">{g.name}</span>)}
            <span className="text-mute">dan game lainnya segera hadir</span>
          </div>
        </section>

        {/* PRODUK */}
        <section id="produk" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Perlengkapan gaming</h2>
            <a href="/produk" className="text-sm font-medium text-volt hover:underline">Semua produk</a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article key={p.id} className="chamfer group bg-panel transition hover:-translate-y-1">
                {/* Ganti blok ini dengan <Image /> foto produk */}
                <div className={`relative flex h-44 items-end bg-gradient-to-br ${p.tint} p-4`}>
                  <span className="font-display text-sm font-semibold text-white/80">{p.cat}</span>
                  {p.tag && <span className="absolute right-3 top-3 bg-gold px-2 py-1 text-xs font-bold text-void">{p.tag}</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug">{p.name}</h3>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-gold">{rupiah(p.price)}</span>
                    <button className="chamfer-sm bg-line px-4 py-2 text-sm font-semibold transition group-hover:bg-hot">Tambah ke keranjang</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* KENAPA */}
        <section id="kenapa" className="scroll-mt-20 bg-panel/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Transaksi jelas dari awal sampai struk</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["Bayar sesuai kebutuhan", "Pilih QRIS, tunai, atau e-wallet. Semua metode berjalan dalam mode simulasi."],
                ["Struk dan invoice otomatis", "Setiap pesanan punya nomor invoice yang bisa dicetak kapan saja."],
                ["Laporan keuangan untuk owner", "Pantau pemasukan per hari, minggu, atau bulan, lalu unduh sebagai PDF."],
              ].map(([t, d]) => (
                <div key={t} className="border-l-2 border-hot pl-5">
                  <h3 className="font-display text-xl font-semibold">{t}</h3>
                  <p className="mt-2 max-w-sm text-mute">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line/60">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-sm text-mute sm:flex-row">
          <p className="font-display font-bold text-ink">KELOMPOK7<span className="text-hot">GG</span></p>
          <p>Proyek Kelompok. Seluruh pembayaran bersifat simulasi.</p>
        </div>
      </footer>
    </>
  );
}
