export type Category = "Laptops" | "Phones" | "Accessories";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  specs: { label: string; value: string }[];
  gradient: string;
};

export const categories: Category[] = ["Laptops", "Phones", "Accessories"];

export const products: Product[] = [
  {
    id: "macbook-pro-14",
    name: 'MacBook Pro 14" (M3)',
    category: "Laptops",
    price: 1999,
    oldPrice: 2199,
    rating: 4.6,
    reviews: 128,
    description:
      "Powerful, portable, and built for professionals. The MacBook Pro with M3 chip delivers exceptional performance for work and creativity.",
    specs: [
      { label: "Chip", value: "Apple M3 Pro" },
      { label: "Memory", value: "18 GB" },
      { label: "Storage", value: "512 GB SSD" },
      { label: "Display", value: '14.2" Liquid Retina XDR' },
      { label: "Battery", value: "Up to 18 hours" },
    ],
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    category: "Phones",
    price: 1099,
    rating: 4.7,
    reviews: 342,
    description:
      "Titanium design, A17 Pro chip and a pro camera system. The most capable iPhone yet.",
    specs: [
      { label: "Chip", value: "A17 Pro" },
      { label: "Storage", value: "256 GB" },
      { label: "Display", value: '6.1" Super Retina XDR' },
      { label: "Camera", value: "48 MP main" },
      { label: "Battery", value: "Up to 23 hours video" },
    ],
    gradient: "from-slate-500 to-slate-800",
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro 2",
    category: "Accessories",
    price: 249,
    rating: 4.5,
    reviews: 210,
    description:
      "Active noise cancellation, adaptive transparency and personalized spatial audio in a compact case.",
    specs: [
      { label: "Noise cancellation", value: "Active (up to 2x)" },
      { label: "Chip", value: "H2" },
      { label: "Battery", value: "Up to 6 hours" },
      { label: "Case", value: "USB-C, MagSafe" },
    ],
    gradient: "from-sky-400 to-blue-600",
  },
  {
    id: "apple-watch-9",
    name: "Apple Watch Series 9",
    category: "Accessories",
    price: 399,
    rating: 4.4,
    reviews: 187,
    description:
      "A brighter display, a faster chip and a new way to interact with your watch using Double Tap.",
    specs: [
      { label: "Chip", value: "S9 SiP" },
      { label: "Display", value: "Always-On Retina" },
      { label: "Case", value: "45 mm aluminium" },
      { label: "Battery", value: "Up to 18 hours" },
    ],
    gradient: "from-rose-400 to-orange-500",
  },
  {
    id: "dell-xps-13",
    name: "Dell XPS 13",
    category: "Laptops",
    price: 1299,
    oldPrice: 1399,
    rating: 4.3,
    reviews: 96,
    description:
      "Ultra-thin, light and fast. A compact laptop with an edge-to-edge InfinityEdge display.",
    specs: [
      { label: "Processor", value: "Intel Core Ultra 7" },
      { label: "Memory", value: "16 GB" },
      { label: "Storage", value: "512 GB SSD" },
      { label: "Display", value: '13.4" FHD+' },
    ],
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    id: "galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    category: "Phones",
    price: 1199,
    rating: 4.6,
    reviews: 254,
    description:
      "Galaxy AI features, a 200 MP camera and the built-in S Pen in a titanium frame.",
    specs: [
      { label: "Chip", value: "Snapdragon 8 Gen 3" },
      { label: "Storage", value: "256 GB" },
      { label: "Display", value: '6.8" Dynamic AMOLED 2X' },
      { label: "Camera", value: "200 MP main" },
    ],
    gradient: "from-violet-500 to-fuchsia-600",
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    category: "Accessories",
    price: 349,
    oldPrice: 399,
    rating: 4.8,
    reviews: 412,
    description:
      "Industry-leading noise cancelling headphones with crystal clear calls and 30 hours of battery life.",
    specs: [
      { label: "Type", value: "Over-ear, wireless" },
      { label: "Battery", value: "Up to 30 hours" },
      { label: "Noise cancelling", value: "Yes, adaptive" },
      { label: "Connection", value: "Bluetooth 5.2" },
    ],
    gradient: "from-zinc-600 to-zinc-900",
  },
  {
    id: "logitech-mx-master-3s",
    name: "Logitech MX Master 3S",
    category: "Accessories",
    price: 99,
    rating: 4.7,
    reviews: 305,
    description:
      "A quiet, precise and comfortable wireless mouse with an 8K DPI sensor and MagSpeed scrolling.",
    specs: [
      { label: "Sensor", value: "8000 DPI" },
      { label: "Buttons", value: "7" },
      { label: "Battery", value: "Up to 70 days" },
      { label: "Connection", value: "Bluetooth / Logi Bolt" },
    ],
    gradient: "from-cyan-500 to-blue-700",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}