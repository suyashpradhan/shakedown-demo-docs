import { createContext, createElement, useContext } from "react";

// Shakedown Demo UI: three components and a theme, written without JSX so the
// package needs no build step.

const DEFAULT_THEME = Object.freeze({
  colors: { primary: "#2f5bd3", danger: "#c62f3c", neutral: "#5b6170" },
  radius: 6,
});

/** A theme: the default with your overrides, one level deep for colors. */
export function createTheme(overrides = {}) {
  return Object.freeze({
    ...DEFAULT_THEME,
    ...overrides,
    colors: { ...DEFAULT_THEME.colors, ...(overrides.colors ?? {}) },
  });
}

const ThemeContext = createContext(DEFAULT_THEME);

/** Gives every component below it the theme. */
export function ThemeProvider({ theme, children }) {
  return createElement(ThemeContext.Provider, { value: theme ?? DEFAULT_THEME }, children);
}

/** The current theme. */
export function useTheme() {
  return useContext(ThemeContext);
}

const VARIANTS = ["primary", "danger", "neutral"];
const SIZES = { sm: "4px 8px", md: "8px 14px", lg: "12px 20px" };

/**
 * A button. `variant` is "primary" (default), "danger" or "neutral"; `size` is
 * "sm", "md" (default) or "lg". It renders <button data-variant data-size>.
 */
export function Button({ variant = "primary", size = "md", disabled = false, onClick, children }) {
  if (!VARIANTS.includes(variant)) {
    throw new Error(`Button: unknown variant "${variant}". Use one of: ${VARIANTS.join(", ")}`);
  }
  if (!(size in SIZES)) {
    throw new Error(`Button: unknown size "${size}". Use one of: ${Object.keys(SIZES).join(", ")}`);
  }
  const theme = useTheme();
  return createElement(
    "button",
    {
      type: "button",
      disabled,
      onClick,
      "data-variant": variant,
      "data-size": size,
      style: {
        background: theme.colors[variant],
        color: "white",
        border: "none",
        borderRadius: theme.radius,
        padding: SIZES[size],
        opacity: disabled ? 0.5 : 1,
      },
    },
    children,
  );
}

/**
 * A count badge. Shows `count`, or `${max}+` when count is above `max`
 * (default 99). Renders nothing for a count of 0 unless `showZero` is set.
 */
export function Badge({ count, max = 99, showZero = false, tone = "neutral" }) {
  if (count === 0 && !showZero) return null;
  const theme = useTheme();
  const text = count > max ? `${max}+` : String(count);
  return createElement(
    "span",
    {
      role: "status",
      "data-tone": tone,
      style: { background: theme.colors[tone], color: "white", borderRadius: 999, padding: "0 6px" },
    },
    text,
  );
}
