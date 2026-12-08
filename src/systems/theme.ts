export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const themeStorageKey = "umrfolio-theme";
export const themeModes: readonly ThemeMode[] = ["system", "light", "dark"];

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark";
}

export function syncBrowserThemeColor() {
  const color = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-hero-bg")
    .trim();
  if (!color) return;

  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(
    (meta) => {
      if (meta.hasAttribute("media")) meta.removeAttribute("media");
      if (meta.content !== color) meta.content = color;
    },
  );
}

// Applied before first paint so the correct theme is present with no flash.
// Reads the stored mode (defaulting to "system"), resolves "system" against the
// OS preference, and records both the resolved theme and the chosen mode.
export const themeBootstrapScript = `
(() => {
  try {
    var storageKey = "${themeStorageKey}";
    var stored = localStorage.getItem(storageKey);
    var mode =
      stored === "light" || stored === "dark" || stored === "system"
        ? stored
        : "system";
    var theme =
      mode === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : mode;

    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.style.colorScheme = theme;

    var syncThemeColor = function () {
      var color = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-hero-bg")
        .trim();
      if (!color) return;
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
        if (meta.hasAttribute("media")) meta.removeAttribute("media");
        if (meta.getAttribute("content") !== color) {
          meta.setAttribute("content", color);
        }
      });
    };
    syncThemeColor();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", syncThemeColor, { once: true });
    }
  } catch (e) {
    // CSS provides the light fallback if storage or matchMedia is unavailable.
  }
})();
`;
