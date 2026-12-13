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

      // A short footer on a tall monitor still needs room to fill its tile.
      const last = sections.at(-1)?.element;
      const line = dock && last
        ? Math.max(viewport * offset, viewport - last.offsetHeight * 0.75)
        : viewport * offset;

      let current = "";
      let step = 0;
      let start = 0;
      let end = distance;
      for (const { element, href } of sections) {
        if (!element) continue;
        const boundary = Math.max(0, element.getBoundingClientRect().top + window.scrollY - line);
        if (boundary > y && y < distance - 0.5) {
          end = Math.min(boundary, distance);
          break;
        }
        current = href;
        start = boundary;
        step++;
      }

      if (dock?.current) {
        const fraction = distance === 0 ? 0 : y >= distance - 0.5 ? 1 : (y - start) / (end - start);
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
