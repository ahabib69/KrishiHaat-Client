"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/hooks/useTheme";

// Sonner's green and red toast text is a little too light on its tinted background in the light
// theme (about 4.3 : 1). The same hues, darker, pass WCAG AA (4.5 : 1). The dark theme of Sonner
// already has enough contrast.
const lightToastColors = {
  "--success-text": "hsl(140, 100%, 22%)",
  "--error-text": "hsl(360, 100%, 38%)",
} as React.CSSProperties;

// The toast messages of the whole site, in the colours of the chosen theme
const AppToaster = () => {
  const { theme } = useTheme();

  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      theme={theme}
      style={theme === "light" ? lightToastColors : undefined}
    />
  );
};

export default AppToaster;
