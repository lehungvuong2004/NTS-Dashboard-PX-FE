import { create } from "zustand";
import type { GenerralToast, GenerralConfirmation, GenerralCategory } from "../../types";
import { EDashboardKyDuLieu } from "../../enums";
import { DEFAULT_AUTO_SWITCH_PAGE_INTERVAL, DEFAULT_TICKER_DURATION } from "../../constants";

interface GenerralState {
  isLoading: boolean;
  setLoading: (value: boolean) => void;

  toast: GenerralToast | null;
  setToast: (toast: GenerralToast) => void;
  
  Confirmation: GenerralConfirmation | null;
  setConfirmation: (confirmation: GenerralConfirmation | null) => void;
  
  currentAdminPageName: string;
  setCurrentAdminPageName: (name: string) => void;
  
  isSidebarExpand: boolean;
  setIsSidebarExpand: (value: boolean) => void;
  
  info: { maDonVi: string, tenDonVi: string, isIknow: boolean, logoUrl: string | null, faviconUrl: string | null, maTrangChu: string | null, thoiGianCapNhatMoiNhat: string; tocDoTicker: number, tocDoChuyenTrang: number };
  setInfo: (info: { maDonVi: string, tenDonVi: string, isIknow: boolean, logoUrl: string | null, faviconUrl: string | null, maTrangChu: string | null, thoiGianCapNhatMoiNhat: string; tocDoTicker: number, tocDoChuyenTrang: number }) => void;
  
  dataPeriod: { type: number, time: string };
  setDataPeriod: (value: { type: number, time: string }) => void;
  
  lastUpdateTime: Date | null;
  setLastUpdateTime: (time: Date | null) => void;

  categories: GenerralCategory[] | null;
  setCategories: (categories: GenerralCategory[] | null) => void;
}

export const useGenerralStore = create<GenerralState>((set) => ({
  isLoading: false,
  setLoading: (value) => set({ isLoading: value }),
  
  toast: null,
  setToast: (toast) => set({ toast }),
  
  Confirmation: null,
  setConfirmation: (confirmation) => set({ Confirmation: confirmation }),
  
  currentAdminPageName: "",
  setCurrentAdminPageName: (name) => set({ currentAdminPageName: name }),
  
  isSidebarExpand: true,
  setIsSidebarExpand: (value) => set({ isSidebarExpand: value }),
  
  info: { maDonVi: "", tenDonVi: "", isIknow: false, logoUrl: null, faviconUrl: null, maTrangChu: null, thoiGianCapNhatMoiNhat: "", tocDoTicker: DEFAULT_TICKER_DURATION, tocDoChuyenTrang: DEFAULT_AUTO_SWITCH_PAGE_INTERVAL },
  setInfo: (info: { maDonVi: string, tenDonVi: string, isIknow: boolean, logoUrl: string | null, faviconUrl: string | null, maTrangChu: string | null, thoiGianCapNhatMoiNhat: string; tocDoTicker: number, tocDoChuyenTrang: number }) => set({ info }),
  
  dataPeriod: { type: EDashboardKyDuLieu.NAM, time: '2025' },
  setDataPeriod: (dataPeriod: { type: number, time: string }) => set({ dataPeriod }),
  
  lastUpdateTime: null,
  setLastUpdateTime: (time: Date | null) => set({ lastUpdateTime: time }),

  categories: null,
  setCategories: (categories) => set({ categories })
}));
