export type AuthUser = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  role: string;
  activo: number | boolean;
  created_at: string;
  updated_at: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: string;
  user: AuthUser;
};

const ACCESS_TOKEN_KEY = "sumac_quinua_access_token";
const TOKEN_TYPE_KEY = "sumac_quinua_token_type";
const USER_KEY = "sumac_quinua_user";

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getAuthToken(): string | null {
  if (!hasStorage()) return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getTokenType(): string {
  if (!hasStorage()) return "Bearer";
  return window.localStorage.getItem(TOKEN_TYPE_KEY) || "Bearer";
}

export function getStoredUser(): AuthUser | null {
  if (!hasStorage()) return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    window.localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function setAuthSession(payload: LoginResponse): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, payload.access_token);
  window.localStorage.setItem(TOKEN_TYPE_KEY, payload.token_type || "Bearer");
  window.localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
}

export function setStoredUser(user: AuthUser): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession(): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(TOKEN_TYPE_KEY);
  window.localStorage.removeItem(USER_KEY);
}
