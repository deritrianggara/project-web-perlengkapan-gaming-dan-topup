import { Suspense } from "react";
import ProdukList from "@/components/pembeli/ProdukList";

// useSearchParams di komponen klien wajib dibungkus Suspense.
export default function ProdukPage() {
  return (
    <Suspense fallback={<p className="px-5 py-20 text-center text-mute">Memuat produk...</p>}>
      <ProdukList />
    </Suspense>
  );
}
