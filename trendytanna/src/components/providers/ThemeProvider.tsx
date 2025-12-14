"use client";

import React, { useEffect } from "react";
import { useThemeStore } from "@/store/theme";

interface ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { theme } = useThemeStore();

  useEffect(() => {
    // Ensure light theme is applied on mount and prevent flash
    if (typeof window !== "undefined") {
      const root = document.documentElement;
      
      // Remove dark class first to ensure light theme
      root.classList.remove("dark");
      
      // Then apply theme based on state
      if (theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [theme]);

  // Apply initial theme on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const root = document.documentElement;
      // Ensure light theme is default
      if (!root.classList.contains("dark")) {
        root.classList.remove("dark");
      }
    }
  }, []);

  return <>{children}</>;
};

export default ThemeProvider;

