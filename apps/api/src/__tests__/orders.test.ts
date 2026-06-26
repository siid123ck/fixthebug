import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { resetDbForTests } from "../data/db.js";

async function login(email = "maya@example.com") {
  const response = await request(createApp())
    .post("/auth/login")
    .send({ email, password: "Password123!" });

  return response.body.accessToken as string;
}

describe("orders", () => {
  beforeEach(() => {
    resetDbForTests();
  });

  it("creates a checkout order", async () => {
    const token = await login();

    const response = await request(createApp())
      .post("/orders/checkout")
      .set("authorization", `Bearer ${token}`)
      .send({ items: [{ productId: "prd_oversized_black", quantity: 1 }] })
      .expect(201);

    expect(response.body.order.totalCents).toBe(3999);
  });
});
