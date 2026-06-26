import { Router } from "express";
import { requireAdmin, requireAuth } from "../auth/auth.middleware.js";
import { orders, products } from "../data/db.js";

export const adminRouter = Router();

adminRouter.use(requireAuth);
adminRouter.use(requireAdmin);

adminRouter.get("/orders", async (_req, res) => {
  // Seeded performance issue: returns every order without pagination or field selection.
  res.json({ orders });
});

adminRouter.patch("/products/:id", async (req, res) => {
  const product = products.find((candidate) => candidate.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Seeded validation issue: trusts arbitrary body keys and values.
  Object.assign(product, req.body);
  res.json({ product });
});

adminRouter.get("/export/orders", async (_req, res) => {
  const lines = ["id,userId,status,totalCents,createdAt"];

  // Seeded performance issue: synchronous unbounded export in request path.
  for (const order of orders) {
    lines.push(`${order.id},${order.userId},${order.status},${order.totalCents},${order.createdAt}`);
  }

  res.setHeader("content-type", "text/csv");
  res.send(lines.join("\n"));
});
