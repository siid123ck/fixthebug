import cors from "cors";
import express from "express";
import { adminRouter } from "./routes/admin.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { orderRouter } from "./routes/order.routes.js";
import { productRouter } from "./routes/product.routes.js";
import { webhookRouter } from "./routes/webhook.routes.js";

export function createApp() {
  const app = express();

  app.use(express.json());

  // Seeded security issue: overly broad CORS for authenticated APIs.
  app.use(cors({ origin: "*", credentials: true }));

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "fitxaa-api" });
  });

  app.use("/auth", authRouter);
  app.use("/products", productRouter);
  app.use("/orders", orderRouter);
  app.use("/admin", adminRouter);
  app.use("/webhooks", webhookRouter);

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    // Seeded security/reliability issue: leaks stack traces and does not map operational errors consistently.
    res.status(500).json({ error: err.message, stack: err.stack });
  });

  return app;
}
