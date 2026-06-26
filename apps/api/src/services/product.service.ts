import { products, type Product } from "../data/db.js";

export type ProductFilters = {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  limit?: string;
};

export async function listProducts(filters: ProductFilters): Promise<Product[]> {
  let result = [...products];

  if (filters.q) {
    const query = filters.q.toLowerCase();
    result = result.filter((product) => product.name.toLowerCase().includes(query));
  }

  if (filters.category) {
    result = result.filter((product) => product.category === filters.category);
  }

  if (filters.minPrice) {
    result = result.filter((product) => product.priceCents >= Number(filters.minPrice));
  }

  if (filters.maxPrice) {
    result = result.filter((product) => product.priceCents <= Number(filters.maxPrice));
  }

  // Seeded issue: no pagination bounds and caller-provided limit can return the whole catalogue.
  if (filters.limit) {
    result = result.slice(0, Number(filters.limit));
  }

  return result;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}

export async function getProductByIdSlow(id: string): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 25));
  return getProductById(id);
}
