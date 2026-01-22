import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface GenerralToast {
  type: "success" | "error" | "warning" | "info";
  message: string;
}

interface GenerralConfirmation {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

interface GenerralState {
  isLoading: boolean;
  toast: GenerralToast | null;
  Confirmation: GenerralConfirmation | null;
}

const initialState: GenerralState = {
  isLoading: false,
  toast: null,
  Confirmation: null,
};

const generralSlice = createSlice({
  name: "generral",
  initialState,
  reducers: {
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setToast: (state, action: PayloadAction<GenerralToast>) => {
      state.toast = action.payload;
    },
    setConfirmation: (state, action: PayloadAction<GenerralConfirmation>) => {
      state.Confirmation = action.payload;
    },
  },
});

export const { setIsLoading, setToast, setConfirmation } = generralSlice.actions;
export default generralSlice.reducer;