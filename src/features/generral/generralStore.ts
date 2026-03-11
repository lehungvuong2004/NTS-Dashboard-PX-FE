import { create } from "zustand";

export interface GenerralToast {
  type: "success" | "error" | "warning" | "info";
  message: string;
}

export interface GenerralConfirmation {
  title: string;
  description: string;
  onConfirm?: () => void;
}

interface GenerralState {
  isLoading: boolean;
  toast: GenerralToast | null;
  Confirmation: GenerralConfirmation | null;
  currentAdminPageName: string;
  isSidebarExpand: boolean;
  setLoading: (value: boolean) => void;
  setToast: (toast: GenerralToast) => void;
  setConfirmation: (confirmation: GenerralConfirmation | null) => void;
  setCurrentAdminPageName: (name: string) => void;
  setIsSidebarExpand: (value: boolean) => void;
}

export const useGenerralStore = create<GenerralState>((set) => ({
  isLoading: false,
  toast: null,
  Confirmation: null,
  currentAdminPageName: "",
  isSidebarExpand: true,
  setLoading: (value) => set({ isLoading: value }),
  setToast: (toast) => set({ toast }),
  setConfirmation: (confirmation) => set({ Confirmation: confirmation }),
  setCurrentAdminPageName: (name) => set({ currentAdminPageName: name }),
  setIsSidebarExpand: (value) => set({ isSidebarExpand: value }),
}));
