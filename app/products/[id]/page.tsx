import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import ProductTabs from "@/components/ProductTabs";
import StarRating from "@/components/StartRating";
import { formatPrice, getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product?.name ?? "Product" };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav className="mb-5 text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-600">Home</Link> ›{" "}
        <Link href="/products" className="hover:text-blue-600">Products</Link> ›{" "}
        <span className="text-slate-800">{product.name}</span>
      </nav>

      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[1.1fr_1fr]">
        <div className="flex gap-3">
          <div className="hidden flex-col gap-2 sm:flex">
            {[0, 1, 2].map((i) => (
              <ProductImage
                key={i}
                product={product}
                iconSize={24}
                className={`h-16 w-16 ${i === 0 ? "ring-2 ring-blue-600" : "opacity-60"}`}
              />
            ))}
          </div>
          <ProductImage product={product} iconSize={120} className="h-72 flex-1 md:h-96" />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <StarRating value={product.rating} size={16} />
            <span className="font-medium text-slate-800">{product.rating}</span>
            <span>({product.reviews} reviews)</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-blue-600">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-slate-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded bg-rose-100 px-1.5 py-0.5 text-xs font-semibold text-rose-600">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mt-6">
            <ProductActions />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <ProductTabs product={product} />
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Related Products</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}