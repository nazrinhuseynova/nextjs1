import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsExplorer from "@/components/ProductsExplorer";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">Products</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Explore our latest technology products.
      </p>
      <Suspense fallback={<p className="text-sm text-slate-500">Loading...</p>}>
        <ProductsExplorer products={products} />
      </Suspense>
    </div>
  );
}