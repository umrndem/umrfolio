"use client";

import { useEffect, useState } from "react";
import {
  isThemeMode,
  themeModes,
  themeStorageKey,
  syncBrowserThemeColor,
  type ResolvedTheme,
  type ThemeMode,
} from "@/systems/theme";

const modeLabels: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

function systemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  return mode === "system" ? systemTheme() : mode;
}

function applyTheme(theme: ResolvedTheme, mode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themeMode = mode;
  root.style.colorScheme = theme;
  syncBrowserThemeColor();
}

export function ThemeToggle() {
  // The server and initial client render agree; the pre-paint script owns the
  // palette until the stored selection is restored after hydration.
  const [mode, setMode] = useState<ThemeMode>("system");

  useEffect(() => {
    // Read the stored mode directly (don't depend on the bootstrap having set
    // data-theme-mode) and re-apply, so a stale cached bootstrap can't leave the
    // control showing "system" while a stored light/dark theme is painted.
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(themeStorageKey);
    } catch {
      // Fall back to whatever the bootstrap recorded on the element.
      stored = document.documentElement.dataset.themeMode ?? null;
    }
    const restored: ThemeMode = isThemeMode(stored) ? stored : "system";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(restored);
    applyTheme(resolveTheme(restored), restored);
  }, []);

  // While following the system, react to *future* OS preference changes only.
  // Deliberately no immediate apply here: on mount `mode` is still the initial
  // "system" before the restore effect runs, so applying now would clobber a
  // stored light/dark theme. The restore effect and selectMode already set it.
  useEffect(() => {
    if (mode !== "system") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => applyTheme(systemTheme(), "system");
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [mode]);

  useEffect(() => {
    const selector = 'meta[name="theme-color"]';
    const containsThemeColor = (node: Node) =>
      node instanceof Element &&
      (node.matches(selector) || node.querySelector(selector) !== null);

    // Next can replace viewport metadata during a soft navigation. Keep those
    // tags aligned with the saved mode rather than their server-rendered values.
    const observer = new MutationObserver((records) => {
      const themeColorChanged = records.some((record) =>
        record.type === "attributes"
          ? record.target instanceof Element && record.target.matches(selector)
          : [...record.addedNodes, ...record.removedNodes].some(containsThemeColor),
      );
      if (themeColorChanged) syncBrowserThemeColor();
    });
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["content", "media"],
    });
    syncBrowserThemeColor();
    return () => observer.disconnect();
  }, []);

  function selectMode(next: string) {
    if (!isThemeMode(next)) return;
    setMode(next);
    applyTheme(resolveTheme(next), next);
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // The in-memory state and applied theme still hold without storage.
    }
  }

  return (
    <label className="theme-toggle">
      <span className="sr-only">Color theme</span>
      <span
        className={`theme-toggle__disc theme-toggle__disc--${mode}`}
        aria-hidden="true"
      />
      <select
        className="theme-toggle__select"
        value={mode}
        onChange={(event) => selectMode(event.target.value)}
      >
        {themeModes.map((themeMode) => (
          <option key={themeMode} value={themeMode}>
            {modeLabels[themeMode]}
          </option>
        ))}
      </select>
    </label>
  );
}
