"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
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
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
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
      node instanceof Element && (node.matches(selector) || node.querySelector(selector) !== null);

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

  // Keep focus on the combobox. Moving through the options is reversible
  // until a click, Enter or Space commits a selection.
  const [cursor, setCursor] = useState<ThemeMode | null>(null);
  const group = useRef<HTMLDivElement>(null);
  const open = cursor !== null;

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !group.current?.contains(event.target)) setCursor(null);
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function selectMode(next: ThemeMode) {
    setCursor(null);
    const theme = resolveTheme(next);
    const root = document.documentElement;
    const disc = group.current?.querySelector(".theme-toggle__trigger svg");
    const commit = () => {
      setMode(next);
      applyTheme(theme, next);
    };

    if (
      theme !== root.dataset.theme &&
      disc &&
      document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const { x, y, width, height } = disc.getBoundingClientRect();
      root.style.setProperty("--theme-x", `${x + width / 2}px`);
      root.style.setProperty("--theme-y", `${y + height / 2}px`);
      root.dataset.themeTransition = "";
      const transition = document.startViewTransition(() => flushSync(commit));
      void transition.finished.then(() => {
        delete root.dataset.themeTransition;
        root.style.removeProperty("--theme-x");
        root.style.removeProperty("--theme-y");
      });
    } else {
      commit();
    }

    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // The in-memory state and applied theme still hold without storage.
    }
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const position = themeModes.indexOf(cursor ?? mode);

    switch (event.key) {
      case "Escape":
        if (!open) return;
        setCursor(null);
        break;
      case "Home":
        setCursor(themeModes[0]);
        break;
      case "End":
        setCursor(themeModes[themeModes.length - 1]);
        break;
      case "ArrowUp":
      case "ArrowDown": {
        const delta = event.key === "ArrowUp" ? -1 : 1;
        setCursor(
          open ? themeModes[(position + delta + themeModes.length) % themeModes.length] : mode,
        );
        break;
      }
      case " ":
      case "Enter":
        if (cursor) selectMode(cursor);
        else setCursor(mode);
        break;
      default: {
        const match = themeModes.find((option) => option[0] === event.key.toLowerCase());
        if (!match) return;
        if (open) setCursor(match);
        else selectMode(match);
      }
    }
    event.preventDefault();
  }

  return (
    <div className="theme-toggle" ref={group}>
      <button
        className="theme-toggle__trigger"
        type="button"
        role="combobox"
        aria-label="Color theme"
        aria-expanded={open}
        aria-controls="theme-options"
        aria-activedescendant={cursor ? `theme-${cursor}` : undefined}
        value={mode}
        onClick={() => setCursor(open ? null : mode)}
        onBlur={() => setCursor(null)}
        onKeyDown={navigate}
      >
        <ThemeGlyph mode={mode} />
        {modeLabels[mode]}
        <svg
          className="theme-toggle__chevron"
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <ul
        id="theme-options"
        className="theme-toggle__menu"
        role="listbox"
        aria-label="Color theme"
        hidden={!open}
        onPointerDown={(event) => event.preventDefault()}
      >
        {themeModes.map((item) => (
          <li
            key={item}
            id={`theme-${item}`}
            role="option"
            aria-selected={mode === item}
            data-active={cursor === item}
            onPointerMove={() => setCursor(item)}
            onClick={() => selectMode(item)}
          >
            <ThemeGlyph mode={item} />
            <span>{modeLabels[item]}</span>
            {mode === item && (
              <svg
                className="theme-toggle__check"
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path d="m2 9 4.5 4.5L16 4" stroke="currentColor" strokeWidth="2" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ThemeGlyph({ mode }: { mode: ThemeMode }) {
  return (
    <svg
      className="theme-toggle__glyph"
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      {mode === "system" && (
        <path
          fillRule="evenodd"
          d="M12 1a11 11 0 1 0 0 22 11 11 0 1 0 0-22Zm0 2.2a8.8 8.8 0 1 1 0 17.6Z"
        />
      )}
      {mode === "light" && (
        <>
          <circle cx="12" cy="12" r="6" />
          <path
            d="M12 0v4m0 16v4M0 12h4m16 0h4M3.5 3.5l2.8 2.8m11.4 11.4 2.8 2.8m0-17-2.8 2.8M6.3 17.7l-2.8 2.8"
            stroke="currentColor"
            strokeWidth="2.25"
          />
        </>
      )}
      {mode === "dark" && (
        <path d="M21.9 14.3A10.6 10.6 0 0 1 9.7 2.1 10.4 10.4 0 1 0 21.9 14.3Z" />
      )}
    </svg>
  );
}
