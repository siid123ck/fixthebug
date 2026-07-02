import { products, type Product } from "../data/db.js";

export type ProductFilters = {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: string;
  limit?: string;
};

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parsePositiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  if (Number.isInteger(parsed) && parsed > 0) {
    return parsed;
  }

  return fallback;
}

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

  const page = parsePositiveInt(filters.page, DEFAULT_PAGE);
  const requestLimit = parsePositiveInt(filters.limit, DEFAULT_LIMIT);
  const limit = Math.min(requestLimit, MAX_LIMIT);
  const offset = (page - 1) * limit;

  result = result.slice(offset, offset + limit);

  return result;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}

export async function getProductByIdSlow(id: string): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 25));
  return getProductById(id);
}
