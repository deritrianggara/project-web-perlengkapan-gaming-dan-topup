
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { categories, rupiah, type Product } from "@/lib/data";
import { readStore, writeStore, useStore } from "@/lib/storage";

const STORAGE_KEY = "k7_seller_products";

const emptyForm = {
  name: "",
  slug: categories[0].slug,
  price: "",
  desc: "",
  tag: "",
};

export default function SellerProductsPage() {
  const router = useRouter();
  const { session, ready: sessionReady } = useSession();

  const { value: allProducts, ready: productsReady } =
    useStore<Product[]>(STORAGE_KEY, []);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!sessionReady) return;

    if (!session || session.role !== "seller") {
      router.replace("/login");
    }
  }, [session, sessionReady, router]);

  // Hanya produk milik seller yang sedang login.
  const productList = session
    ? allProducts.filter(
        (item) => item.sellerEmail === session.email
      )
    : [];

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const saveProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session || session.role !== "seller") return;

    if (
      !form.name.trim() ||
      !form.desc.trim() ||
      Number(form.price) <= 0
    ) {
      alert("Lengkapi semua data produk dengan benar.");
      return;
    }

    const currentProducts = readStore<Product[]>(
      STORAGE_KEY,
      []
    );

    const category = categories.find(
      (item) => item.slug === form.slug
    );

    if (!category) return;

    if (editingId !== null) {
      const ownedProduct = currentProducts.find(
        (item) =>
          item.id === editingId &&
          item.sellerEmail === session.email
      );

      if (!ownedProduct) {
        alert("Produk tidak ditemukan atau bukan milikmu.");
        closeForm();
        return;
      }

      const updated = currentProducts.map((item) =>
        item.id === editingId &&
        item.sellerEmail === session.email
          ? {
              ...item,
              name: form.name.trim(),
              slug: category.slug,
              cat: category.label,
              price: Number(form.price),
              desc: form.desc.trim(),
              tag: form.tag.trim(),
            }
          : item
      );

      writeStore(STORAGE_KEY, updated);
    } else {
      const newProduct: Product = {
        id:
          Math.max(
            0,
            ...currentProducts.map((item) => item.id)
          ) + 1,
        slug: category.slug,
        cat: category.label,
        name: form.name.trim(),
        price: Number(form.price),
        desc: form.desc.trim(),
        tag: form.tag.trim(),
        tint: "from-cyan-500 to-blue-800",
        sellerEmail: session.email,
      };

      writeStore(STORAGE_KEY, [
        ...currentProducts,
        newProduct,
      ]);
    }

    closeForm();
  };

  const editProduct = (product: Product) => {
    if (!session || product.sellerEmail !== session.email) {
      return;
    }

    setEditingId(product.id);

    setForm({
      name: product.name,
      slug: product.slug,
      price: String(product.price),
      desc: product.desc,
      tag: product.tag,
    });

    setShowForm(true);
  };

  const deleteProduct = (id: number) => {
    if (!session) return;

    const currentProducts = readStore<Product[]>(
      STORAGE_KEY,
      []
    );

    const ownedProduct = currentProducts.find(
      (item) =>
        item.id === id &&
        item.sellerEmail === session.email
    );

    if (!ownedProduct) {
      alert("Kamu tidak memiliki akses ke produk ini.");
      return;
    }

    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus produk ini?"
    );

    if (!confirmed) return;

    writeStore(
      STORAGE_KEY,
      currentProducts.filter(
        (item) =>
          !(
            item.id === id &&
            item.sellerEmail === session.email
          )
      )
    );
  };

  if (!sessionReady || !productsReady || !session || session.role !== "seller") {
    return (
      <div className="grid min-h-screen place-items-center text-mute">
        Memuat produk...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-void p-5 text-ink md:p-8">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-hot">
            SELLER MANAGEMENT
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold">
            Produk Saya
          </h1>

          <p className="mt-2 text-sm text-mute">
            Kelola produk milik toko kamu sendiri.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm);
            setShowForm(true);
          }}
          className="rounded-lg bg-hot px-5 py-3 font-semibold text-white transition hover:brightness-110"
        >
          + Tambah Produk
        </button>
      </div>

      {/* STATISTIK */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-panel p-5">
          <p className="text-sm text-mute">Total Produk Saya</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-volt">
            {productList.length}
          </h2>
        </div>

        <div className="rounded-xl border border-line bg-panel p-5">
          <p className="text-sm text-mute">Kategori Produk</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-gold">
            {categories.length}
          </h2>
        </div>
      </div>

      {/* FORM PRODUK */}
      {showForm && (
        <div className="mt-8 rounded-xl border border-line bg-panel p-6">
          <h2 className="font-display text-xl font-bold">
            {editingId !== null
              ? "Edit Produk"
              : "Tambah Produk Baru"}
          </h2>

          <form onSubmit={saveProduct} className="mt-6 space-y-5">

            <div>
              <label className="text-sm text-mute">
                Nama Produk
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Masukkan nama produk"
                className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 outline-none focus:border-hot"
                required
              />
            </div>

            <div>
              <label className="text-sm text-mute">
                Kategori
              </label>
              <select
                value={form.slug}
                onChange={(e) =>
                  setForm({ ...form, slug: e.target.value })
                }
                className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 outline-none focus:border-hot"
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-mute">
                Harga Produk (Rp)
              </label>
              <input
                type="number"
                min="1"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                placeholder="Contoh: 150000"
                className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 outline-none focus:border-hot"
                required
              />
            </div>

            <div>
              <label className="text-sm text-mute">
                Label Produk
              </label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) =>
                  setForm({ ...form, tag: e.target.value })
                }
                placeholder="Contoh: Baru, Terlaris, Diskon"
                className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 outline-none focus:border-hot"
              />
            </div>

            <div>
              <label className="text-sm text-mute">
                Deskripsi Produk
              </label>
              <textarea
                value={form.desc}
                onChange={(e) =>
                  setForm({ ...form, desc: e.target.value })
                }
                placeholder="Jelaskan detail produk..."
                rows={4}
                className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 outline-none focus:border-hot"
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-hot px-6 py-3 font-semibold text-white hover:brightness-110"
              >
                {editingId !== null
                  ? "Simpan Perubahan"
                  : "Simpan Produk"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg border border-line px-6 py-3 font-semibold hover:bg-line"
              >
                Batal
              </button>
            </div>

          </form>
        </div>
      )}

      {/* DAFTAR PRODUK */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">
            Daftar Produk
          </h2>

          <span className="text-sm text-mute">
            {productList.length} produk
          </span>
        </div>

        {productList.length === 0 ? (
          <div className="mt-5 rounded-xl border border-line bg-panel p-10 text-center">
            <p className="text-mute">
              Belum ada produk. Silakan tambahkan produk baru.
            </p>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-panel text-mute">
                <tr>
                  <th className="p-4">Produk</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4">Harga</th>
                  <th className="p-4">Label</th>
                  <th className="p-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {productList.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-line bg-void hover:bg-panel/60"
                  >
                    <td className="p-4">
                      <p className="font-semibold">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-mute">
                        {product.desc}
                      </p>
                    </td>

                    <td className="p-4 text-mute">
                      {product.cat}
                    </td>

                    <td className="p-4 font-semibold text-gold">
                      {rupiah(product.price)}
                    </td>

                    <td className="p-4 text-volt">
                      {product.tag || "-"}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => editProduct(product)}
                          className="rounded-md bg-blue-500/10 px-3 py-2 text-blue-400 hover:bg-blue-500/20"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="rounded-md bg-red-500/10 px-3 py-2 text-red-400 hover:bg-red-500/20"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
