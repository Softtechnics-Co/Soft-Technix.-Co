"use client";

import { createContext, useContext, useEffect } from "react";

// Site is locked to dark mode only — no light mode, ever. Regardless of the
// visitor's OS/browser preference or anything previously stored in
// localStorage, we always force the "dark" class on <html>.
const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    localStorage.setItem("softtechnix-theme", "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: "dark", toggleTheme: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
