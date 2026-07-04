import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { apiPost } from "../api/client";

type AuthUser = {
  id: string;
  email: string;
  role: string;
  passwordHash?: string;
  name: string;
};

type AuthState = {
  accessToken?: string;
  user?: AuthUser;
};

type AuthContextValue = AuthState & {
  login(email: string, password: string): Promise<void>;
  logout(): void;
};

const authStorageKey = "fitxaa_auth";
const AuthContext = createContext<AuthContextValue | null>(null);

function isAuthUser(obj: any): obj is AuthUser {
  if(!obj || typeof obj !== "object") return false;
  const requiredProps = ["id", "email", "role", "name"];
  return requiredProps.every((prop) => prop in obj && typeof obj[prop] === "string");
}

function toSafeAuthState(obj: any): AuthState {
  if (!obj || typeof obj !== "object") return {};
  const { accessToken, user } = obj;
  if (typeof accessToken !== "string" || !isAuthUser(user)) {
    return {};
  }
  return { accessToken, user };
}

function loadAuthState(): AuthState {
  const raw = localStorage.getItem(authStorageKey);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return toSafeAuthState(parsed);
  } catch {
    localStorage.removeItem(authStorageKey);
    return {};
  }
}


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
   
    const safeAuthState = toSafeAuthState(response);

    // Seeded security issue: stores bearer token and server-returned user object directly in localStorage.
    localStorage.setItem(authStorageKey, JSON.stringify(safeAuthState));
    setAuth(safeAuthState);
  }

  function logout() {
    localStorage.removeItem(authStorageKey);
    setAuth({});
  }

  const value = useMemo(() => ({ ...auth, login, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}
