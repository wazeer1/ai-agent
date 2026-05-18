import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  systemTheme: "light" | "dark";
}

// Get initial theme from localStorage or default to system
const getInitialTheme = (): ThemeMode => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("theme") as ThemeMode;
    if (stored && ["light", "dark", "system"].includes(stored)) {
      return stored;
    }
  }
  return "system";
};

// Get system theme preference
const getSystemTheme = (): "light" | "dark" => {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
};

const initialState: ThemeState = {
  mode: getInitialTheme(),
  systemTheme: getSystemTheme(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", action.payload);
      }
    },

    toggleTheme: (state) => {
      // Cycle through: light -> dark -> system -> light
      switch (state.mode) {
        case "light":
          state.mode = "dark";
          break;
        case "dark":
          state.mode = "system";
          break;
        case "system":
          state.mode = "light";
          break;
        default:
          state.mode = "light";
      }

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", state.mode);
      }
    },

    updateSystemTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.systemTheme = action.payload;
    },

    resetTheme: (state) => {
      state.mode = "system";
      state.systemTheme = getSystemTheme();

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("theme");
      }
    },
  },
});

export const { setTheme, toggleTheme, updateSystemTheme, resetTheme } =
  themeSlice.actions;

export default themeSlice.reducer;

// Selectors
export const selectTheme = (state: { theme: ThemeState }) => state.theme.mode;
export const selectSystemTheme = (state: { theme: ThemeState }) =>
  state.theme.systemTheme;
export const selectEffectiveTheme = (state: { theme: ThemeState }) => {
  return state.theme.mode === "system"
    ? state.theme.systemTheme
    : state.theme.mode;
};
