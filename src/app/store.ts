import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "@/features/auth/services/authApi";
import { dashboardApi } from "@/features/dashboard/services/dashboardApi";
import authSlice from "@/features/auth/store/authSlice";
import themeSlice from "@/stores/themeSlice";
import settingsSlice from "@/stores/settingsSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    theme: themeSlice,
    settings: settingsSlice,
    [authApi.reducerPath]: authApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    })
      .concat(authApi.middleware)
      .concat(dashboardApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
