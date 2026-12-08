import { configureStore } from "@reduxjs/toolkit";

import LinkReducer from "./slices/LinkSlice";

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export const store = configureStore({
  reducer: {
    activeLink: LinkReducer,
  },
});
