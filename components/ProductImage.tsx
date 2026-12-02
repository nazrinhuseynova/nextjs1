import { Headphones, Laptop, Smartphone, Watch } from "lucide-react";
import type { Product } from "@/lib/products";

type Props = {
  product: Pick<Product, "id" | "category" | "gradient" | "name">;
  className?: string;
  iconSize?: number;
};

function pickIcon(product: Props["product"]) {
  if (product.category === "Laptops") return Laptop;
  if (product.category === "Phones") return Smartphone;
  if (product.id.includes("watch")) return Watch;
  return Headphones;
}

export default function ProductImage({
  product,
  className = "",
  iconSize = 56,
}: Props) {
  const Icon = pickIcon(product);
  return (
    <div
      role="img"
      aria-label={product.name}
      className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient} text-white/90 ${className}`}
    >
      <Icon size={iconSize} strokeWidth={1.4} />
    </div>
  );
}