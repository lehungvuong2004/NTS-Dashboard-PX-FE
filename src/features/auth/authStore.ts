import { create } from "zustand";

export type AuthUser = Record<string, string | number | boolean | null>;

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: AuthUser | null;
  setAuth: (payload: { token: string; user: AuthUser }) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  token: null,
  user: null,
  setAuth: (payload) =>
    set({
      isAuthenticated: true,
      token: payload.token,
      user: payload.user,
    }),
  clearAuth: () =>
    set({
      isAuthenticated: false,
      token: null,
      user: null,
    }),
}));
