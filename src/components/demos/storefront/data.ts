export interface Product {
  id: string;
  name: string;
  category: "Workspace" | "Audio" | "Lighting" | "Accessories";
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  gradient: string;
  description: string;
  variants: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "aura-01",
    name: "Halo Studio Desk Lamp",
    category: "Lighting",
    price: 129,
    rating: 4.9,
    reviews: 142,
    badge: "Best Seller",
    gradient: "from-amber-400/30 via-orange-300/20 to-slate-800/30",
    description:
      "Adjustable aluminum desk lamp with stepless warm-to-cool color temperature and zero-glare diffuser.",
    variants: ["Matte Black", "Brushed Silver", "Sand"],
  },
  {
    id: "aura-02",
    name: "Kivo Mechanical Keyboard",
    category: "Workspace",
    price: 189,
    rating: 4.8,
    reviews: 98,
    badge: "New",
    gradient: "from-indigo-500/30 via-sky-400/20 to-slate-900/30",
    description:
      "Compact 75% gasket-mounted wireless mechanical keyboard with hot-swappable tactile switches and PBT keycaps.",
    variants: ["Graphite", "Cloud White", "Slate Blue"],
  },
  {
    id: "aura-03",
    name: "Echo ANC Studio Headphones",
    category: "Audio",
    price: 249,
    rating: 4.9,
    reviews: 215,
    badge: "Top Rated",
    gradient: "from-emerald-500/30 via-teal-400/20 to-slate-900/30",
    description:
      "Adaptive noise cancellation with 42-hour battery life, multipoint Bluetooth, and memory-foam ear cushions.",
    variants: ["Obsidian", "Stone", "Forest"],
  },
  {
    id: "aura-04",
    name: "Nordic Wool Desk Mat",
    category: "Accessories",
    price: 54,
    rating: 4.7,
    reviews: 76,
    gradient: "from-slate-500/30 via-zinc-400/20 to-slate-900/30",
    description:
      "Merino felt desk pad with natural cork underside to protect your desk surface and dampen keyboard acoustics.",
    variants: ["Charcoal", "Light Gray"],
  },
  {
    id: "aura-05",
    name: "Arc Aluminum Monitor Stand",
    category: "Workspace",
    price: 115,
    rating: 4.8,
    reviews: 64,
    gradient: "from-cyan-500/30 via-blue-400/20 to-slate-900/30",
    description:
      "CNC-machined anodized riser that elevates your display to ergonomic eye level with under-shelf storage.",
    variants: ["Space Gray", "Silver"],
  },
  {
    id: "aura-06",
    name: "Pulse Compact Speaker",
    category: "Audio",
    price: 149,
    rating: 4.6,
    reviews: 89,
    gradient: "from-violet-500/30 via-purple-400/20 to-slate-900/30",
    description:
      "Rich room-filling desktop stereo sound tuned for vocal clarity, calls, and late-night deep work playlists.",
    variants: ["Midnight", "Chalk"],
  },
  {
    id: "aura-07",
    name: "Lumen Bias Light Bar",
    category: "Lighting",
    price: 69,
    rating: 4.7,
    reviews: 112,
    gradient: "from-rose-400/30 via-amber-300/20 to-slate-900/30",
    description:
      "Monitor-mounted asymmetric LED bar that illuminates your workspace evenly while reducing eye strain.",
    variants: ["Black"],
  },
  {
    id: "aura-08",
    name: "MagDock 3-in-1 Charger",
    category: "Accessories",
    price: 89,
    rating: 4.8,
    reviews: 134,
    badge: "Popular",
    gradient: "from-teal-500/30 via-emerald-400/20 to-slate-900/30",
    description:
      "Weighted magnetic stand for simultaneous fast charging of your phone, earbuds, and smartwatch.",
    variants: ["Matte Black", "Off-White"],
  },
];
