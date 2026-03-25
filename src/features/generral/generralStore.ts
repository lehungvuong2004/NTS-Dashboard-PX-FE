import { create } from "zustand";
import type { GenerralToast, GenerralConfirmation } from "../../types";

interface GenerralState {
  isLoading: boolean;
  toast: GenerralToast | null;
  Confirmation: GenerralConfirmation | null;
  currentAdminPageName: string;
  isSidebarExpand: boolean;
  info: { maDonVi: string, tenDonVi: string, isUsedIKnow: boolean };
  setLoading: (value: boolean) => void;
  setToast: (toast: GenerralToast) => void;
  setConfirmation: (confirmation: GenerralConfirmation | null) => void;
  setCurrentAdminPageName: (name: string) => void;
  setIsSidebarExpand: (value: boolean) => void;
  setInfo: (info: { maDonVi: string, tenDonVi: string, isUsedIKnow: boolean }) => void;
}

export const useGenerralStore = create<GenerralState>((set) => ({
  isLoading: false,
  toast: null,
  Confirmation: null,
  currentAdminPageName: "",
  isSidebarExpand: true,
  info: { maDonVi: "", tenDonVi: "", isUsedIKnow: false },
  setLoading: (value) => set({ isLoading: value }),
  setToast: (toast) => set({ toast }),
  setConfirmation: (confirmation) => set({ Confirmation: confirmation }),
  setCurrentAdminPageName: (name) => set({ currentAdminPageName: name }),
  setIsSidebarExpand: (value) => set({ isSidebarExpand: value }),
  setInfo: (info: { maDonVi: string, tenDonVi: string, isUsedIKnow: boolean }) => set({ info }),
}));
