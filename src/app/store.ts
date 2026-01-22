import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import generralReducer from "../features/generral/generralSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    generral: generralReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
