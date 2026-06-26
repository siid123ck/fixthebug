import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";

describe("auth", () => {
  it("logs in a known customer", async () => {
    const response = await request(createApp())
      .post("/auth/login")
      .send({ email: "maya@example.com", password: "Password123!" })
      .expect(200);

    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.user.email).toBe("maya@example.com");
  });
});
