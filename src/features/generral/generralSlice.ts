import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface GenerralToast {
  type: "success" | "error" | "warning" | "info";
  message: string;
}

interface GenerralConfirmation {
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
}

const initialState: GenerralState = {
  isLoading: false,
  toast: null,
  Confirmation: null,
  currentAdminPageName: '',
  isSidebarExpand: true,
};

const generralSlice = createSlice({
  name: "generral",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setToast: (state, action: PayloadAction<GenerralToast>) => {
      state.toast = action.payload;
    },
    setConfirmation: (state, action: PayloadAction<GenerralConfirmation | null>) => {
      state.Confirmation = action.payload;
    },
    setCurrentAdminPageName: (state, action: PayloadAction<string>) => {
      state.currentAdminPageName = action.payload;
    },
    setIsSidebarExpand: (state, action: PayloadAction<boolean>) => {
      state.isSidebarExpand = action.payload;
    },
  },
});

export const { setLoading, setToast, setConfirmation, setCurrentAdminPageName, setIsSidebarExpand } = generralSlice.actions;
export default generralSlice.reducer;