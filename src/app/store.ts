import { configureStore } from "@reduxjs/toolkit";
import generralReducer from "../features/generral/generralSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    generral: generralReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
