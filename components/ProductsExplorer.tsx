"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, type Category, type Product } from "@/lib/products";
import ProductCard from "./ProductCard";

type Sort = "newest" | "price-asc" | "price-desc" | "rating";

export default function ProductsExplorer({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").toLowerCase();

  const [selected, setSelected] = useState<Category[]>([]);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sort, setSort] = useState<Sort>("newest");

  function toggle(c: Category) {
    setSelected((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
  }

  const visible = useMemo(() => {
    const list = products.filter(
      (p) =>
        (selected.length === 0 || selected.includes(p.category)) &&
        p.price <= maxPrice &&
        p.name.toLowerCase().includes(q),
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, selected, maxPrice, sort, q]);

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold">Categories</h2>
        <label className="flex items-center gap-2 py-1 text-sm">
          <input
            type="checkbox"
            checked={selected.length === 0}
            onChange={() => setSelected([])}
            className="accent-blue-600"
          />
          All Products ({products.length})
        </label>
        {categories.map((c) => (
          <label key={c} className="flex items-center gap-2 py-1 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(c)}
              onChange={() => toggle(c)}
              className="accent-blue-600"
            />
            {c} ({products.filter((p) => p.category === c).length})
          </label>
        ))}

        <h2 className="mb-2 mt-5 text-sm font-semibold">Price Range</h2>
        <input
          type="range"
          min={0}
          max={3000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>$0</span>
          <span>${maxPrice.toLocaleString("en-US")}</span>
        </div>
      </aside>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {visible.length} product{visible.length === 1 ? "" : "s"}
            {q && <> for &quot;{q}&quot;</>}
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm"
          >
            <option value="newest">Sort by: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            No products found.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}