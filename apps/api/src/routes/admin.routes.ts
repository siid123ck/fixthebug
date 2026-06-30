import { Router } from "express";
import { requireAdmin, requireAuth } from "../auth/auth.middleware.js";
import { orders, products } from "../data/db.js";

function parsePositiveInt(value:unknown, fallback:number):number {
  const parsed = Number(value);
  if (Number.isInteger(parsed) && parsed > 0) {
    return parsed;
  }
  return fallback;  
}

export const adminRouter = Router();

adminRouter.use(requireAuth);
adminRouter.use(requireAdmin);

adminRouter.get("/orders", async (req, res) => {
  // Seeded performance issue: returns every order without pagination or field selection.
  const page = parsePositiveInt(req.query.page, 1);
  const requestLimit = parsePositiveInt(req.query.limit, 10);
  const limit = Math.min(requestLimit, 100);
  const offset = (page - 1) * limit;

  const paginatedOrders = orders.slice(offset, offset + limit);
  res.json({ 
    orders: paginatedOrders,
    pagination: {
      page,
      limit,
      total: orders.length,
      totalPages: Math.ceil(orders.length / limit),
    },
   });
});

adminRouter.patch("/products/:id", async (req, res) => {

  const product = products.find((candidate) => candidate.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
    const {
    name,
    description,
    priceCents,
    stock,
  } = req.body as Partial<{
    name: unknown;
    description: unknown;
    priceCents: unknown;
    stock: unknown;
  }>;

    if (name !== undefined) {
    if (typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({ error: "Invalid product name" });
    }

    product.name = name.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({ error: "Invalid product description" });
    }

    product.descriptionHtml = description;
  }

  if (priceCents !== undefined) {
    if (typeof priceCents !== "number" || priceCents < 0) {
      return res.status(400).json({ error: "Invalid product price" });
    }

    product.priceCents = priceCents;
  }

  if (stock !== undefined) {
    if (typeof stock !== "number" || stock < 0) {
      return res.status(400).json({ error: "Invalid product stock" });
    }

    product.inventory = stock;
  }

 

  // Seeded validation issue: trusts arbitrary body keys and values.
  
  Object.assign(product, req.body);
  res.json({ product });
});

function escapeCsvCell(value: unknown): string {
  const text = String(value ?? "");

  const escaped = text.replaceAll('"', '""');

  if (/[",\n\r]/.test(escaped)) {
    return `"${escaped}"`;
  }

  return escaped;
}

adminRouter.get("/export/orders", async (_req, res) => {
  const requestLimit = parsePositiveInt(_req.query.limit, 1000);
  const limit = Math.min(requestLimit, 5000);
  const rows = orders.slice(0, limit);
  const lines = ["id,userId,status,totalCents,createdAt"];

  // Seeded performance issue: synchronous unbounded export in request path.
  for (const order of rows) {
    lines.push([
      order.id,
      order.userId,
      order.status,
      order.totalCents,
      order.createdAt,
    ].map(escapeCsvCell).join(",")
    );
  }

  res.setHeader("content-type", "text/csv");
  res.setHeader("content-disposition", `attachment; filename="orders.csv"`);
  res.send(lines.join("\n"));
});
