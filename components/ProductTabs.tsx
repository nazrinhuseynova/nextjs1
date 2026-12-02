"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import Comments from "./Comments";

type Tab = "description" | "specs" | "comments";

export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<Tab>("comments");

  const tabs: { id: Tab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "specs", label: "Specifications" },
    { id: "comments", label: `Comments (${product.reviews})` },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <div className="flex gap-6 border-b border-slate-200 px-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 py-3 text-sm font-medium ${
              tab === t.id
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === "description" && (
          <p className="text-sm leading-relaxed text-slate-700">
            {product.description}
          </p>
        )}

        {tab === "specs" && (
          <dl className="divide-y divide-slate-100 text-sm">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between py-2">
                <dt className="text-slate-500">{s.label}</dt>
                <dd className="font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "comments" && (
          <Comments baseRating={product.rating} baseCount={product.reviews} />
        )}
      </div>
    </div>
  );
}