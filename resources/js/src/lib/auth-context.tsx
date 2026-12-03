import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { ApiError, apiClient, setUnauthorizedListener } from "./api-client";
import {
  clearAuthSession,
  getAuthToken,
  getStoredUser,
  setAuthSession,
  setStoredUser,
  type AuthUser,
  type LoginResponse,
} from "./auth-storage";

type LoginCredentials = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  isLoggingOut: boolean;
  login: (credentials: LoginCredentials) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<AuthUser | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [token, setToken] = useState<string | null>(() => getAuthToken());
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [isBootstrapping, setIsBootstrapping] = useState<boolean>(() => Boolean(getAuthToken()));
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const resetClientSession = useCallback(() => {
    clearAuthSession();
    setToken(null);
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    setUnauthorizedListener(() => {
      resetClientSession();
      void navigate({ to: "/login", replace: true });
    });

    return () => {
      setUnauthorizedListener(null);
    };
  }, [navigate, resetClientSession]);

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    const currentToken = getAuthToken();
    if (!currentToken) {
      resetClientSession();
      return null;
    }

    try {
      const currentUser = await apiClient.get<AuthUser>("/user");
      setStoredUser(currentUser);
      setUser(currentUser);
      setToken(currentToken);
      return currentUser;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        resetClientSession();
      }
      return null;
    }
  }, [resetClientSession]);

  useEffect(() => {
    let active = true;

    async function hydrateSession() {
      const storedToken = getAuthToken();
      if (!storedToken) {
        if (active) setIsBootstrapping(false);
        return;
      }

      await refreshUser();
      if (active) {
        setIsBootstrapping(false);
      }
    }

    void hydrateSession();

    return () => {
      active = false;
    };
  }, [refreshUser]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const data = await apiClient.post<LoginResponse>("/login", credentials, {
        skipAuth: true,
      });

      setAuthSession(data);
      setToken(data.access_token);
      setUser(data.user);
      queryClient.clear();

      return data;
    },
    [queryClient],
  );

  const logout = useCallback(async () => {
    setIsLoggingOut(true);

    try {
      if (getAuthToken()) {
        await apiClient.post("/logout");
      }
    } catch {
      // Even if the token was already revoked or expired on the backend,
      // always clear the local session and redirect to login.
    } finally {
      resetClientSession();
      setIsLoggingOut(false);
      await navigate({ to: "/login", replace: true });
    }
  }, [navigate, resetClientSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isBootstrapping,
      isLoggingOut,
      login,
      logout,
      refreshUser,
    }),
    [user, token, isBootstrapping, isLoggingOut, login, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }
  return context;
}
