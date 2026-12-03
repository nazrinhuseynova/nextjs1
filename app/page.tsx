import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Laptop,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const perks = [
  { icon: Truck, title: "Fast Delivery", text: "2-3 days" },
  { icon: ShieldCheck, title: "Secure Payment", text: "100% safe" },
  { icon: RotateCcw, title: "Easy Returns", text: "14-day policy" },
  { icon: Headphones, title: "24/7 Support", text: "We are here for you" },
];

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 text-white">
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-14">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Discover the Latest{" "}
                <span className="text-blue-400">Tech Products</span>
              </h1>
              <p className="mt-4 max-w-md text-sm text-slate-300">
                Laptops, phones, accessories and more. Built with Next.js –
                Sample Project for Students.
              </p>
              <div className="mt-6 flex gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold hover:bg-blue-500"
                >
                  Explore Products <ArrowRight size={16} />
                </Link>
                <Link
                  href="/about"
                  className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="hidden items-end justify-center gap-4 md:flex" aria-hidden>
              <div className="flex h-44 w-56 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <Laptop size={96} strokeWidth={1.2} className="text-indigo-300" />
              </div>
              <div className="flex h-56 w-28 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <Smartphone size={64} strokeWidth={1.2} className="text-blue-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon size={24} className="text-blue-600" />
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-blue-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}