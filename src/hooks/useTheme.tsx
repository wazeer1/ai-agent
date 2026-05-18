import { useSelector, useDispatch } from "react-redux";
import { useCallback, useEffect } from "react";
import { RootState } from "@/app/store";
import {
  setTheme,
  toggleTheme as toggleThemeAction,
} from "@/stores/themeSlice";

export type Theme = "light" | "dark" | "system";

export const useTheme = () => {
  const dispatch = useDispatch();
  const { mode, systemTheme } = useSelector((state: RootState) => state.theme);

  // Get the effective theme (resolving 'system' to actual theme)
  const effectiveTheme = mode === "system" ? systemTheme : mode;

  // Update theme in HTML and localStorage
  const updateTheme = useCallback(
    (theme: Theme) => {
      // Update Redux state
      dispatch(setTheme(theme));

      // Update HTML class for Tailwind
      const root = document.documentElement;
      root.classList.remove("light", "dark");

      if (theme === "system") {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
          .matches
          ? "dark"
          : "light";
        root.classList.add(systemTheme);
      } else {
        root.classList.add(theme);
      }

      // Update meta theme-color for mobile browsers
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        const isDark = (theme === "system" ? systemTheme : theme) === "dark";
        metaThemeColor.setAttribute("content", isDark ? "#020817" : "#ffffff");
      }
    },
    [dispatch, systemTheme]
  );

  // Toggle between light and dark (system mode cycles through all three)
  const toggleTheme = useCallback(() => {
    dispatch(toggleThemeAction());
  }, [dispatch]);

  // Set specific theme
  const setThemeMode = useCallback(
    (theme: Theme) => {
      updateTheme(theme);
    },
    [updateTheme]
  );

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemThemeChange = () => {
      if (mode === "system") {
        updateTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    // Initial theme application
    updateTheme(mode);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, [mode, updateTheme]);

  // Get theme icon name for UI
  const getThemeIcon = useCallback(() => {
    switch (mode) {
      case "light":
        return "sun";
      case "dark":
        return "moon";
      case "system":
        return "monitor";
      default:
        return "sun";
    }
  }, [mode]);

  // Get theme display name
  const getThemeDisplayName = useCallback(() => {
    switch (mode) {
      case "light":
        return "Light";
      case "dark":
        return "Dark";
      case "system":
        return "System";
      default:
        return "Light";
    }
  }, [mode]);

  // Check if current theme is dark
  const isDark = effectiveTheme === "dark";

  // Check if current theme is light
  const isLight = effectiveTheme === "light";

  return {
    // Current theme state
    theme: mode,
    effectiveTheme,
    systemTheme,
    isDark,
    isLight,

    // Actions
    toggleTheme,
    setTheme: setThemeMode,

    // Utilities
    getThemeIcon,
    getThemeDisplayName,
  };
};
