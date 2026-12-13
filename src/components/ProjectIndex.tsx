"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type ProjectIndexProps = {
  children: ReactNode;
  previews: ReactNode[];
};

export function ProjectIndex({ children, previews }: ProjectIndexProps) {
  const [{ active, previous }, setSelection] = useState({ active: 0, previous: -1 });
  const list = useRef<HTMLDivElement>(null);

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
    for (const row of rows.children) observer.observe(row);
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
