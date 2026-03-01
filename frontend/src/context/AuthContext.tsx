import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AUTH_UNAUTHORIZED_EVENT, AuthContext } from "./auth-context";
import { storage } from "../utils/storage";
import type { AuthContextValue } from "./auth-context";
import type { User } from "../types";

const getInitialUser = (): User | null => {
  const serialized = storage.getUser();
  if (!serialized) {
    return null;
  }

  try {
    return JSON.parse(serialized) as User;
  } catch {
    storage.clearUser();
    storage.clearToken();
    return null;
  }
};

const getInitialToken = (): string | null => {
  return storage.getToken();
};

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(getInitialToken);
  const [user, setUser] = useState<User | null>(getInitialUser);

  const clearSession = useCallback(() => {
    storage.clearToken();
    storage.clearUser();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession();
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login: (nextToken: string, nextUser: User) => {
        storage.setToken(nextToken);
        storage.setUser(JSON.stringify(nextUser));
        setToken(nextToken);
        setUser(nextUser);
      },
      logout: () => {
        clearSession();
      },
    }),
    [clearSession, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
