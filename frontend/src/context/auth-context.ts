import { createContext } from "react";
import type { User } from "../types";

export type AuthContextValue = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
};

export const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
