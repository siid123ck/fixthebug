import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";

describe("products", () => {
  it("returns the Fitxaa catalogue", async () => {
    const response = await request(createApp()).get("/products").expect(200);

    expect(response.body.products.length).toBeGreaterThan(0);
    expect(response.body.products[0].name).toEqual(expect.any(String));
  });
});
