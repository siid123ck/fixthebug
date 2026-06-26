import { createContext, ReactNode, useContext, useState } from "react";
import { apiPost } from "../api/client";

type AuthState = {
  accessToken?: string;
  user?: { id: string; email: string; role: string; passwordHash?: string; name: string };
};

type AuthContextValue = AuthState & {
  login(email: string, password: string): Promise<void>;
  logout(): void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>(() => {
    const raw = localStorage.getItem("fitxaa_auth");
    return raw ? JSON.parse(raw) : {};
  });

  async function login(email: string, password: string) {
    const response = await apiPost<{ accessToken: string; user: AuthState["user"] }>("/auth/login", {
      email,
      password
    });

    // Seeded security issue: stores bearer token and server-returned user object directly in localStorage.
    localStorage.setItem("fitxaa_auth", JSON.stringify(response));
    setAuth(response);
  }

  function logout() {
    localStorage.removeItem("fitxaa_auth");
    setAuth({});
  }

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}
