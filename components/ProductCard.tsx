import Link from "next/link";
import { Heart } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import ProductImage from "./ProductImage";
import StarRating from "./StartRating";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative block rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <Heart
        size={16}
        className="absolute right-5 top-5 z-10 text-white/80"
        aria-hidden
      />
      <ProductImage product={product} className="h-40 w-full" />
      <div className="px-1 pb-1 pt-3">
        <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-600">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <StarRating value={product.rating} size={12} />
          <span>
            {product.rating} ({product.reviews})
          </span>
        </div>
        <p className="mt-2 text-lg font-bold text-blue-600">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}