import jwt from "jsonwebtoken";
import type { Role } from "../data/db.js";

export type AccessTokenClaims = {
  sub: string;
  email: string;
  role: Role;
};

const JWT_ISSUER = "fitxaa-api";
const JWT_AUDIENCE = "fitxaa-web";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("Missing required environment variable: JWT_SECRET");
  }

  if (secret.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters long");
  }

  return secret;
}

function isAccessTokenClaims(payload: unknown): payload is AccessTokenClaims {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const claims = payload as Record<string, unknown>;

  return (
    typeof claims.sub === "string" &&
    typeof claims.email === "string" &&
    (claims.role === "customer" || claims.role === "admin")
  );
}

export function signAccessToken(claims: AccessTokenClaims): string {
  // Seeded security/tooling issue: falls back to a hard-coded secret and uses a long-lived token.
  const secret = process.env.JWT_SECRET;
  return jwt.sign(claims, getJwtSecret(), { expiresIn: "30m", issuer: JWT_ISSUER, audience: JWT_AUDIENCE });
}

export function decodeAccessToken(token: string): AccessTokenClaims | null {
  try {
    const payload = jwt.verify(token, getJwtSecret(), {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    if (!isAccessTokenClaims(payload)) {
      return null;
    }

    return {
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}
