import { EResponseStatus } from "../enums";
import { useAuthStore } from "../features/auth/authStore";
import { API_BASE_URL } from "../constants";

const PREFIX_URL = "/api/v1";
const DEFAULT_TIMEOUT = 15000

interface RequestOptions extends RequestInit {
  timeout?: number
}

const getToken = (): string | null => useAuthStore.getState().token;

async function request<T>(url: string, options: RequestOptions = {}, isAuth: boolean): Promise<T> {
  const { timeout = DEFAULT_TIMEOUT, ...fetchOptions } = options
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)

  try {
    const token = getToken();
    const response = await fetch(API_BASE_URL + PREFIX_URL + url, {
      ...fetchOptions,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: isAuth ? (token ? `Bearer ${token}` : "") : "",
        ...(fetchOptions.headers || {})
      }
    });
    
    if (response.status === EResponseStatus.UNAUTHORIZED && window.location.pathname !== "/login") {
      console.error("Unauthorized");
      useAuthStore.getState().clearAuth();
      localStorage.clear()
      window.location.href = "/login";
    }

    const contentType = response.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      return await response.json();
    }

    return (await response.blob()) as unknown as T;
  } catch (error) {
    if ((error as any).name === "AbortError") throw new Error("Request timeout");
    throw error;
  } finally {
    clearTimeout(id);
  }
}

//#region fetch with auth token
export const get = <T>(url: string): Promise<T> => request<T>(url, { method: "GET" }, false);

export const post = <T>(url: string, body?: unknown): Promise<T> => request<T>(url, { method: "POST", body: JSON.stringify(body) }, false);

export const put = <T>(url: string, body?: unknown): Promise<T> => request<T>(url, { method: "PUT", body: JSON.stringify(body) }, false);

export const del = <T>(url: string): Promise<T> => request<T>(url, { method: "DELETE" }, false);

export const upload = async <T>(url: string, formData: FormData) => {
  const token = getToken();
  const response = await fetch(API_BASE_URL + PREFIX_URL + url, {
    method: "POST",
    headers: {
      Authorization: token ? `Bearer ${token}` : ""
    },
    body: formData
  });

  if (!response.ok) throw new Error("Upload failed");

  return response.json() as Promise<T>;
}

export const download = async (url: string, filename: string, authorization: string = "") => {
  const response = await fetch(url, {
    method: "GET",
    headers: authorization
    ? { Authorization: authorization, "Content-Type": "application/octet-stream" }
    : { "Content-Type": "application/octet-stream" },
  });
  if (!response.ok) throw new Error("Download failed");

  const blob = await response.blob();

  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

export const downloadWithAuth = async (url: string, filename: string) => {
  const token = getToken();
  await download( API_BASE_URL + PREFIX_URL + url, filename, `Bearer ${token}`);
}

export const getWithAuth = <T>(url: string): Promise<T> => request<T>(url, { method: "GET" }, true);

export const postWithAuth = <T>(url: string, body?: unknown): Promise<T> => request<T>(url, { method: "POST", body: JSON.stringify(body) }, true);

export const putWithAuth = <T>(url: string, body?: unknown): Promise<T> => request<T>(url, { method: "PUT", body: JSON.stringify(body) }, true);

export const delWithAuth = <T>(url: string): Promise<T> => request<T>(url, { method: "DELETE" }, true);
//#endregion