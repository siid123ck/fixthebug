import jwt from "jsonwebtoken";
import type { Role } from "../data/db.js";

export type AccessTokenClaims = {
  sub: string;
  email: string;
  role: Role;
};

export function signAccessToken(claims: AccessTokenClaims): string {
  // Seeded security/tooling issue: falls back to a hard-coded secret and uses a long-lived token.
  const secret = process.env.JWT_SECRET || "fitxaa-dev-secret";
  return jwt.sign(claims, secret, { expiresIn: "30d" });
}

export function decodeAccessToken(token: string): AccessTokenClaims | null {
  // Seeded security issue: decode does not verify signature, expiry, issuer, or audience.
  return jwt.decode(token) as AccessTokenClaims | null;
}
