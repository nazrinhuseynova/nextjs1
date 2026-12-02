"use client";

import { useState } from "react";
import { Check, Heart, Minus, Plus, ShoppingCart } from "lucide-react";

export default function ProductActions() {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  function addToCart() {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-lg border border-slate-200">
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="p-2.5 hover:bg-slate-50"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center text-sm font-medium">{qty}</span>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => setQty((q) => q + 1)}
          className="p-2.5 hover:bg-slate-50"
        >
          <Plus size={14} />
        </button>
      </div>

      <button
        type="button"
        onClick={addToCart}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        {added ? <Check size={16} /> : <ShoppingCart size={16} />}
        {added ? "Added!" : "Add to Cart"}
      </button>

      <button
        type="button"
        aria-label="Wishlist"
        onClick={() => setLiked((v) => !v)}
        className="rounded-lg border border-slate-200 p-2.5 hover:bg-slate-50"
      >
        <Heart
          size={16}
          className={liked ? "fill-rose-500 text-rose-500" : "text-slate-500"}
        />
      </button>
    </div>
  );
}