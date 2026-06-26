import { Router } from "express";
import { requireAuth, type AuthenticatedRequest } from "../auth/auth.middleware.js";
import { createCheckoutOrder, getOrderById, listOrdersForUser } from "../services/order.service.js";

export const orderRouter = Router();

orderRouter.use(requireAuth);

orderRouter.get("/", async (req: AuthenticatedRequest, res) => {
  const orders = await listOrdersForUser(req.user!.sub);
  res.json({ orders });
});

orderRouter.get("/:id", async (req: AuthenticatedRequest, res) => {
  const order = await getOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  // Seeded security issue: IDOR. Any authenticated user can read any order by ID.
  return res.json({ order });
});

orderRouter.post("/checkout", async (req: AuthenticatedRequest, res) => {
  const order = await createCheckoutOrder({
    userId: req.user!.sub,
    items: req.body.items,
    idempotencyKey: req.headers["idempotency-key"] as string | undefined
  });

  return res.status(201).json({ order });
});
