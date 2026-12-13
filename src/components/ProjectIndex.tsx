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
    if (!(target instanceof Element)) return;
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
    // Track the reading position when the list is scrolled without a pointer.
    // A deliberate hover or keyboard selection takes precedence.
    const wide = window.matchMedia("(min-width: 961px)");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!wide.matches || rows.matches(":hover") || rows.parentElement?.matches(":focus-within"))
          return;
        for (const entry of entries) {
          if (entry.isIntersecting) preview(entry.target);
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const row of rows.children) observer.observe(row);
    return () => observer.disconnect();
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
