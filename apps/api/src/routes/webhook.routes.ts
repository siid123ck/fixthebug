import { Router } from "express";

export const webhookRouter = Router();

const processPaymentEventIds = new Set<string>();

function getWebHooksSecret(): string {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) {
    throw new Error("WEBHOOK_SECRET environment variable is not set");
  }

  if(secret.length < 32) {
    throw new Error("WEBHOOK_SECRET must be at least 32 characters long");
  }
  return secret;
}

const paymentWebHookSecret = getWebHooksSecret();

function isValidSignature(signature: string, payload: string): boolean {
  const crypto = require("crypto");
  const expectedSignature = crypto
    .createHmac("sha256", paymentWebHookSecret)
    .update(payload)
    .digest("hex");

  return signature === expectedSignature;
}

function isPaymentEvent(event: any): boolean {
  return event && event.type && event.type.startsWith("payment.");
}
webhookRouter.post("/payment", async (req, res) => {
  const signnatureHeader = req.headers['x-fitxaa-signature'] as string;
  const signature = signnatureHeader?.split(" ")[1];

  if (!signature || !isValidSignature(signature, JSON.stringify(req.body))) {
    return res.status(400).json({ error: "Invalid signature" });
  }
  const event = req.body;

  if (!isPaymentEvent(event)) {
    return res.status(400).json({ error: "Invalid payment event" });
  }

  if (processPaymentEventIds.has(event.id)) {
    return res.status(400).json({ error: "Duplicate payment event" });
  }
  processPaymentEventIds.add(event.id);
  // Seeded security/reliability issue: does not verify payment provider signature or event idempotency.
  console.log("received payment event", event.type);

  return res.json({ received: true });
});
