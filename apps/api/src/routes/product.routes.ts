import { Router } from "express";
import { listProducts, getProductById } from "../services/product.service.js";

export const productRouter = Router();

productRouter.get("/", async (req, res) => {
  const products = await listProducts(req.query as Record<string, string>);
  res.json({ products });
});

productRouter.get("/:id", async (req, res) => {
  const product = await getProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json({ product });
});
