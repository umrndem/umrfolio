"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

type ProjectIndexProps = {
  children: ReactNode;
  additional: ReactNode[];
  previews: ReactNode[];
};

export function ProjectIndex({ children, additional, previews }: ProjectIndexProps) {
  const [{ active, previous }, setSelection] = useState({ active: 0, previous: -1 });
  const list = useRef<HTMLDivElement>(null);

  // Back needs both the group and its open cards to restore the same scroll position.
  useLayoutEffect(() => {
    const rows = list.current;
    if (!rows) return;
    const panels = Array.from(rows.querySelectorAll("details"));
    for (const panel of panels) {
      if (history.state?.openProjectPanels?.includes(panel.id)) panel.open = true;
    }
    const remember = () => {
      const openProjectPanels = panels.filter((panel) => panel.open).map((panel) => panel.id);
      history.replaceState({ ...history.state, openProjectPanels }, "");
    };
    rows.addEventListener("toggle", remember, true);
    return () => rows.removeEventListener("toggle", remember, true);
  }, []);

  const preview = useCallback((target: EventTarget) => {
    if (!(target instanceof Element) || target.closest(".project-direct")) return;
    const card = target.closest<HTMLElement>("[data-project-index]");
    if (!card) return;
    const next = Number(card.dataset.projectIndex);
    setSelection((current) =>
      next === current.active ? current : { active: next, previous: current.active },
    );
  }, []);

  useEffect(() => {
    const rows = list.current;
    if (!rows) return;
    // On phones the illustration travels with its link. On larger layouts
    // the sticky preview also follows scroll unless the reader chose a row.
    const inline = window.matchMedia("(hover: none) and (max-width: 1100px)");
    const wide = window.matchMedia("(min-width: 961px)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const visible = new Set<Element>();
    let settle = 0;
    let reading: Element | undefined;

    const selectRow = () => {
      const next = Array.from(visible).at(-1);
      window.clearTimeout(settle);
      if (reading !== next || !inline.matches || !motion.matches) {
        reading?.removeAttribute("data-reading");
        reading = undefined;
      }
      if (!next) return;

      if (inline.matches) {
        // A quick flick should pass over the list without flashing each print.
        if (motion.matches && !reading) {
          settle = window.setTimeout(() => {
            reading = next;
            reading.setAttribute("data-reading", "");
          }, 70);
        }
      } else if (
        wide.matches &&
        !rows.matches(":hover") &&
        !rows.parentElement?.matches(":focus-within")
      ) {
        preview(next);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Adjacent rows can both intersect the reading line. Choose the
        // one that just arrived and fall back to its neighbor on reversal.
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        selectRow();
      },
      { rootMargin: "-39% 0px -60% 0px" },
    );
    for (const row of rows.querySelectorAll(".project-entry")) observer.observe(row);
    inline.addEventListener("change", selectRow);
    motion.addEventListener("change", selectRow);
    return () => {
      observer.disconnect();
      window.clearTimeout(settle);
      motion.removeEventListener("change", selectRow);
      inline.removeEventListener("change", selectRow);
      reading?.removeAttribute("data-reading");
    };
  }, [preview]);

  return (
    <div className="project-index">
      <div
        ref={list}
        className="project-list"
        onPointerOver={(event) => {
          if (event.pointerType === "mouse") preview(event.target);
        }}
        onFocus={(event) => preview(event.target)}
        onClick={(event) => preview(event.target)}
      >
        {children}
        {additional.length > 0 && (
          <details
            className="project-more"
            id="more-projects"
            onToggle={(event) => {
              if (event.currentTarget.open) return;
              const lastSelected = previews.length - additional.length - 1;
              setSelection((current) =>
                current.active > lastSelected
                  ? { active: lastSelected, previous: current.active }
                  : current,
              );
            }}
          >
            <summary>
              More projects ({additional.length})
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m5 9 7 7 7-7" stroke="currentColor" strokeWidth="2" />
              </svg>
            </summary>
            <div className="project-more__rows">{additional}</div>
          </details>
        )}
      </div>
      <div className="project-index__stage" data-direction={active < previous ? "up" : "down"}>
        {/* Keep the outgoing print behind the incoming one during the wipe.
            Exactly one preview participates in pointer and keyboard navigation. */}
        {previews.map((preview, index) => (
          <div
            key={index}
            className="project-index__slide"
            inert={index !== active}
            data-state={index === active ? "current" : index === previous ? "previous" : "hidden"}
          >
            {preview}
          </div>
        ))}
      </div>
    </div>
  );
}
