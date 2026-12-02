import type { Metadata } from "next";
import { Package, Star, Users } from "lucide-react";

export const metadata: Metadata = { title: "About" };

const stats = [
  { icon: Package, value: "1K+", label: "Products" },
  { icon: Users, value: "5K+", label: "Users" },
  { icon: Star, value: "4.6", label: "Avg. Rating" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">About TechStore</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
        TechStore is a sample e-commerce project built with Next.js. It
        demonstrates modern web development concepts such as routing, data
        fetching, comments, ratings and a clean UI.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon size={22} />
            </span>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}