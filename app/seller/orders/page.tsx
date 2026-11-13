
"use client";

import { useState } from "react";

type Order = {
  id: number;
  buyer: string;
  product: string;
  quantity: number;
  total: number;
  status: string;
};

const initialOrders: Order[] = [
  {
    id: 1001,
    buyer: "Andi",
    product: "Keyboard Gaming",
    quantity: 1,
    total: 350000,
    status: "Menunggu",
  },
  {
    id: 1002,
    buyer: "Budi",
    product: "Mouse Gaming",
    quantity: 2,
    total: 240000,
    status: "Diproses",
  },
  {
    id: 1003,
    buyer: "Citra",
    product: "Headset Gaming",
    quantity: 1,
    total: 450000,
    status: "Selesai",
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  function updateStatus(id: number, status: string) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  }

  return (
    <div className="min-h-screen bg-void p-8 text-ink">
      <h1 className="text-3xl font-bold">Manajemen Pesanan</h1>

      <p className="mt-2 text-mute">
        Kelola dan pantau pesanan dari pembeli.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {["Menunggu", "Diproses", "Selesai", "Dibatalkan"].map((status) => (
          <div key={status} className="rounded-xl border border-line p-5">
            <p className="text-sm text-mute">{status}</p>
            <h2 className="mt-2 text-2xl font-bold">
              {orders.filter((o) => o.status === status).length}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="p-4">ID Pesanan</th>
              <th className="p-4">Pembeli</th>
              <th className="p-4">Produk</th>
              <th className="p-4">Jumlah</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-line">
                <td className="p-4">#{order.id}</td>
                <td className="p-4">{order.buyer}</td>
                <td className="p-4">{order.product}</td>
                <td className="p-4">{order.quantity}</td>
                <td className="p-4">
                  Rp{order.total.toLocaleString("id-ID")}
                </td>
                <td className="p-4">
                  <span className="rounded-lg bg-gray-200 px-3 py-1 text-sm text-gray-800">
                    {order.status}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    className="rounded-lg border border-line bg-void p-2"
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
