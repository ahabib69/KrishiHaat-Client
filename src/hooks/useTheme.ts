"use client";

import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeToTheme } from "@/lib/theme";
import type { Theme } from "@/lib/theme";

// The server cannot read localStorage, so it always draws the light theme first
const getServerTheme = (): Theme => "light";

// The theme the visitor chose, and a function to change it. Every component that uses this
// hook is drawn again when the theme changes.
export const useTheme = () => {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);

  return { theme, setTheme };
};
