import { clearAuthSession, getAuthToken, getTokenType } from "./auth-storage";

export type ValidationErrors = Record<string, string[]>;

export class ApiError extends Error {
  readonly status: number;
  readonly errors?: ValidationErrors;
  readonly data?: unknown;

  constructor(
    message: string,
    status: number,
    options?: { errors?: ValidationErrors; data?: unknown },
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = options?.errors;
    this.data = options?.data;
  }
}

export type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  skipAuth?: boolean;
};

type UnauthorizedListener = () => void;

let unauthorizedListener: UnauthorizedListener | null = null;

export function setUnauthorizedListener(listener: UnauthorizedListener | null): void {
  unauthorizedListener = listener;
}

function buildApiUrl(endpoint: string): string {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const apiPath = normalizedEndpoint.startsWith("/api/")
    ? normalizedEndpoint
    : `/api${normalizedEndpoint}`;

  return `${baseUrl}${apiPath}`;
}

function extractErrorMessage(payload: unknown, status: number): string {
  if (payload && typeof payload === "object") {
    const record = payload as { message?: unknown; errors?: ValidationErrors };

    if (record.errors) {
      const firstError = Object.values(record.errors).flat()[0];
      if (typeof firstError === "string" && firstError.trim().length > 0) {
        return firstError;
      }
    }

    if (typeof record.message === "string" && record.message.trim().length > 0) {
      return record.message;
    }
  }

  return `Error en la solicitud (${status}).`;
}

async function request<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
  const { body, headers: customHeaders, skipAuth = false, ...rest } = options;

  const headers = new Headers(customHeaders);
  headers.set("Accept", "application/json");

  let serializedBody: BodyInit | undefined;
  if (body instanceof FormData) {
    serializedBody = body;
  } else if (body !== undefined) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    serializedBody = JSON.stringify(body);
  }

  if (!skipAuth) {
    const token = getAuthToken();
    if (token) {
      headers.set("Authorization", `${getTokenType()} ${token}`);
    }
  }

  const response = await fetch(buildApiUrl(endpoint), {
    ...rest,
    headers,
    body: serializedBody,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && !skipAuth) {
      clearAuthSession();
      unauthorizedListener?.();
    }

    const errors =
      payload && typeof payload === "object" && "errors" in payload
        ? ((payload as { errors?: ValidationErrors }).errors ?? undefined)
        : undefined;

    throw new ApiError(extractErrorMessage(payload, response.status), response.status, {
      errors,
      data: payload,
    });
  }

  return payload as T;
}

export const apiClient = {
  get: <T>(endpoint: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "GET" }),
  post: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "POST", body }),
  put: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "PUT", body }),
  patch: <T>(
    endpoint: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ) => request<T>(endpoint, { ...options, method: "PATCH", body }),
  delete: <T>(endpoint: string, options?: Omit<ApiRequestOptions, "method">) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};
