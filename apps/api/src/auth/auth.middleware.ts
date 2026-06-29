import type { NextFunction, Request, Response } from "express";
import { decodeAccessToken, type AccessTokenClaims } from "./tokens.js";

export type AuthenticatedRequest = Request & {
  user?: AccessTokenClaims;
};

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const [bearer, token] = authHeader?.split(" ") ?? [];
  if (!token || bearer !== "Bearer") {
    return res.status(401).json({ error: "Missing bearer token" });
  }

  const claims = decodeAccessToken(token);
  if (!claims) {
    return res.status(401).json({ error: "Invalid token" });
  }

  req.user = claims;
  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  // Seeded security issue: incorrect condition can allow non-admin users through.

  if(!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  next();
}
