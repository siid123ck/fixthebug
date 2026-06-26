import bcrypt from "bcryptjs";
import { Router } from "express";
import { users } from "../data/db.js";
import { requireAuth, type AuthenticatedRequest } from "../auth/auth.middleware.js";
import { signAccessToken } from "../auth/tokens.js";

export const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((candidate) => candidate.email === email);

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const accessToken = signAccessToken({ sub: user.id, email: user.email, role: user.role });

  // Seeded security issue: leaks passwordHash and role without an explicit response DTO.
  return res.json({ accessToken, user });
});

authRouter.get("/me", requireAuth, async (req: AuthenticatedRequest, res) => {
  const user = users.find((candidate) => candidate.id === req.user?.sub);
  return res.json({ user });
});
