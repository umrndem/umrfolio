"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type RefObject } from "react";

/**
 * Read the same section boundaries for both the active link and its progress.
 * A unit on the home page is one real tile, including the opening. Other
 * pages have a single continuous track and keep their own local contents nav.
 */
export function useActiveSection(
  links: readonly { href: string }[],
  offset: number,
  dock?: RefObject<HTMLElement | null>,
) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const trackSections = !dock || pathname === "/";

  useEffect(() => {
    let frame = 0;
    const sections = trackSections
      ? links.map(({ href }) => ({ href, element: document.getElementById(href.split("#")[1]) }))
      : [];

    function updateSection() {
      frame = 0;
      const viewport = window.innerHeight;
      const distance = Math.max(0, document.documentElement.scrollHeight - viewport);
      const y = Math.min(distance, Math.max(0, window.scrollY));

      // On very tall screens, reserve a little travel for the last tiles.
      // Late footer changes must not shift the opening or Work boundary.
      const reserve = dock ? Math.min(viewport * 0.18, distance / (sections.length + 1)) : 0;
      const atEnd = distance > 0 && y >= distance - 0.5;
      let current = "";
      let step = 0;
      let start = 0;
      let end = distance;
      for (const [index, { element, href }] of sections.entries()) {
        if (!element || !distance) continue;
        const anchor = element.getBoundingClientRect().top + window.scrollY - viewport * offset;
        const latest = distance - reserve * (sections.length - index);
        const boundary = Math.max(0, Math.min(anchor, latest));
        if (boundary > y && !atEnd) {
          end = boundary;
          break;
        }
        current = href;
        start = boundary;
        step++;
      }

      if (dock?.current) {
        const fraction = atEnd ? 1 : end > start ? (y - start) / (end - start) : 0;
        dock.current.style.setProperty("--reading-progress", String(step + fraction));
      }
      setActiveSection(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    // Native details, font swaps and form feedback can all move the boundaries.
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    updateSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [links, offset, pathname, dock, trackSections]);

  return trackSections ? activeSection : "";
}
