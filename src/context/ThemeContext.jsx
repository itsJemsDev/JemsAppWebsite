"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "light",
  resolvedTheme: "light",
  toggleTheme: () => {},
});

/**
 * Provides light/dark theme state synchronized with system preferences
 * and persisted in localStorage under "jems-theme".
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("system");
  const [resolvedTheme, setResolvedTheme] = useState("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (mode) => {
      const isDark = mode === "dark" || (mode === "system" && mediaQuery.matches);
      document.documentElement.classList.toggle("dark", isDark);
      setResolvedTheme(isDark ? "dark" : "light");
    };

    let saved = null;
    try {
      saved = localStorage.getItem("jems-theme");
    } catch {
      // Ignore storage access restrictions
    }

    const initial = saved === "dark" || saved === "light" ? saved : "system";
    setTheme(initial);
    applyTheme(initial);

    const handleSystemChange = () => {
      setTheme((current) => {
        if (current === "system") {
          applyTheme("system");
        }
        return current;
      });
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    setResolvedTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("jems-theme", next);
    } catch {
      // Ignore storage access restrictions
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
