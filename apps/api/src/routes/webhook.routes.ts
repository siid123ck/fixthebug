import { Router } from "express";

export const webhookRouter = Router();

webhookRouter.post("/payment", async (req, res) => {
  const event = req.body;

  // Seeded security/reliability issue: does not verify payment provider signature or event idempotency.
  console.log("received payment event", event.type);

  return res.json({ received: true });
});
