// The light / dark choice of the visitor. It is kept in localStorage, and the <html> element
// carries it as data-theme, which is what the two DaisyUI themes in globals.css listen to.

export type Theme = "light" | "dark";

export const THEME_KEY = "krishihaat-theme";

const themeNames: Record<Theme, string> = {
  light: "krishihaat",
  dark: "krishihaat-dark",
};

const listeners = new Set<() => void>();

// The small script in layout.tsx has already put the saved theme on <html> before the page is drawn
export const getTheme = (): Theme => {
  return document.documentElement.dataset.theme === themeNames.dark ? "dark" : "light";
};

export const setTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = themeNames[theme];

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked (private mode). The theme still changes for this visit.
  }

  listeners.forEach((listener) => listener());
};

export const subscribeToTheme = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};
