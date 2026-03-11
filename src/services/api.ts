import { useAuthStore } from "../features/auth/authStore";
import { toast } from "sonner";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

const buildUrl = (endPoint: string): string => {
  return `${API_BASE}${endPoint}`;
}

function getHeaders(): Record<string, string> {
  const token = useAuthStore.getState().token;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

const request = async <T>(
  url: string,
  init: RequestInit
): Promise<T> => {
  try {
    const res = await fetch(url, init);
    const data = (await res.json().catch(() => null)) as T;

    if (!res.ok) {
      const message = (data as { message?: string })?.message ?? `Lỗi ${res.status}`;
      toast.error(message);
      return data;
    }

    return data;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Lỗi kết nối";
    toast.error(message);
    throw err;
  }
}

/**
 * GET with Authorization Bearer token.
 * URL = API_BASE + endPoint
 */
export const getWithAuth = async <T = unknown>(endPoint: string): Promise<T> => {
  const url = buildUrl(endPoint);
  return request<T>(url, { method: "GET", headers: getHeaders() });
}

/**
 * POST with Authorization Bearer token.
 * URL = API_BASE + endPoint
 */
export const postWithAuth = async <T = unknown>( endPoint: string, body: unknown ): Promise<T> => {
  const url = buildUrl(endPoint);
  const init: RequestInit = {
    method: "POST",
    headers: getHeaders(),
    body: typeof body === "string" ? body : JSON.stringify(body),
  };
  return request<T>(url, init);
}

/**
 * PUT with Authorization Bearer token.
 * URL = API_BASE + endPoint
 */
export const putWithAuth = async <T = unknown>( endPoint: string, body: unknown ): Promise<T> => {
  const url = buildUrl(endPoint);
  const init: RequestInit = {
    method: "PUT",
    headers: getHeaders(),
    body: typeof body === "string" ? body : JSON.stringify(body),
  };
  return request<T>(url, init);
}

/**
 * DELETE with Authorization Bearer token.
 * URL = API_BASE + endPoint
 */
export const deleteWithAuth = async <T = unknown>(endPoint: string): Promise<T> => {
  const url = buildUrl(endPoint);
  return request<T>(url, { method: "DELETE", headers: getHeaders() });
}
