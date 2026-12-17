// The language choice of the visitor (English or Bangla). It is kept in localStorage, and the
// <html> element carries it as its lang attribute, the same way the theme is kept (lib/theme.ts).

export type Language = "en" | "bn";

export const LANGUAGE_KEY = "krishihaat-language";

const listeners = new Set<() => void>();

// The small script in layout.tsx has already put the saved language on <html>
export const getLanguage = (): Language => {
  return document.documentElement.lang === "bn" ? "bn" : "en";
};

export const setLanguage = (language: Language) => {
  document.documentElement.lang = language;

  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Storage can be blocked (private mode). The language still changes for this visit.
  }

  listeners.forEach((listener) => listener());
};

export const subscribeToLanguage = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};
