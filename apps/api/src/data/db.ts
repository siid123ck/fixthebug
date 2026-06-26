import bcrypt from "bcryptjs";

export type Role = "customer" | "admin";

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  role: Role;
  name: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "oversized-tee" | "compression" | "shorts" | "joggers" | "hoodie" | "activewear";
  priceCents: number;
  inventory: number;
  descriptionHtml: string;
  rating: number;
  reviewCount: number;
};

export type OrderItem = {
  productId: string;
  quantity: number;
  priceCents: number;
};

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  status: "pending" | "paid" | "cancelled";
  totalCents: number;
  idempotencyKey?: string;
  createdAt: string;
};

export const users: User[] = [
  {
    id: "usr_admin",
    email: "admin@fitxaa.dev",
    passwordHash: bcrypt.hashSync("Password123!", 8),
    role: "admin",
    name: "Fitxaa Admin"
  },
  {
    id: "usr_customer_1",
    email: "maya@example.com",
    passwordHash: bcrypt.hashSync("Password123!", 8),
    role: "customer",
    name: "Maya Runner"
  },
  {
    id: "usr_customer_2",
    email: "zade@example.com",
    passwordHash: bcrypt.hashSync("Password123!", 8),
    role: "customer",
    name: "Zade Lifter"
  }
];

export const products: Product[] = [
  {
    id: "prd_oversized_black",
    slug: "oversized-training-tee-black",
    name: "Oversized Training Tee - Black",
    category: "oversized-tee",
    priceCents: 3999,
    inventory: 15,
    descriptionHtml: "<p>Heavyweight oversized gym tee for serious training.</p>",
    rating: 4.8,
    reviewCount: 132
  },
  {
    id: "prd_compression_navy",
    slug: "compression-top-navy",
    name: "Compression Top - Navy",
    category: "compression",
    priceCents: 4499,
    inventory: 8,
    descriptionHtml: "<p>Supportive compression fit for lifting and conditioning.</p>",
    rating: 4.7,
    reviewCount: 86
  },
  {
    id: "prd_shorts_stone",
    slug: "training-shorts-stone",
    name: "Training Shorts - Stone",
    category: "shorts",
    priceCents: 3499,
    inventory: 27,
    descriptionHtml: "<p>Lightweight shorts with a secure phone pocket.</p>",
    rating: 4.6,
    reviewCount: 74
  },
  {
    id: "prd_hoodie_graphite",
    slug: "performance-hoodie-graphite",
    name: "Performance Hoodie - Graphite",
    category: "hoodie",
    priceCents: 6999,
    inventory: 5,
    descriptionHtml: "<p>Warm up, train, and recover in one hoodie.</p><script>console.log('seeded xss')</script>",
    rating: 4.9,
    reviewCount: 51
  }
];

export const orders: Order[] = [
  {
    id: "ord_1001",
    userId: "usr_customer_1",
    items: [
      { productId: "prd_oversized_black", quantity: 1, priceCents: 3999 },
      { productId: "prd_shorts_stone", quantity: 1, priceCents: 3499 }
    ],
    status: "paid",
    totalCents: 7498,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "ord_1002",
    userId: "usr_customer_2",
    items: [{ productId: "prd_hoodie_graphite", quantity: 1, priceCents: 6999 }],
    status: "paid",
    totalCents: 6999,
    createdAt: new Date().toISOString()
  }
];

export function resetDbForTests() {
  products.find((p) => p.id === "prd_oversized_black")!.inventory = 15;
  products.find((p) => p.id === "prd_compression_navy")!.inventory = 8;
  products.find((p) => p.id === "prd_shorts_stone")!.inventory = 27;
  products.find((p) => p.id === "prd_hoodie_graphite")!.inventory = 5;
  orders.splice(2);
}
