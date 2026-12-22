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
  offset: number | ((viewport: number) => number),
  dock?: RefObject<HTMLElement | null>,
) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const trackSections = !dock || pathname === "/";

  useEffect(() => {
    const bars = Array.from(
      dock?.current?.querySelectorAll<HTMLElement>(".site-dock__progress") ?? [],
    );
    const nativeProgress =
      bars.length > 0 &&
      CSS.supports("animation-timeline: scroll(root)") &&
      CSS.supports("animation-range: 0px 1px");

    // Continuous progress needs no JS scroll handler or layout measurements.
    if (nativeProgress && !trackSections) {
      bars[0].toggleAttribute("data-scroll-linked", true);
      return;
    }

    const sections = trackSections ? links : [];
    let targets: HTMLElement[] = [];
    let frame = 0;
    let needsLayout = true;
    let active = -1;
    let distance = 0;
    let stops: number[] = [];

    function measure() {
      // A streamed page can have all its IDs in a hidden tree. Wait for
      // real boxes before registering ranges or highlighting a section.
      if (targets.length !== sections.length) {
        targets = sections
          .map(({ href }) => document.getElementById(href.split("#")[1]))
          .filter((element): element is HTMLElement => !!element?.offsetParent);
        if (targets.length !== sections.length) return false;
        for (const element of targets) observer.observe(element);
      }

      needsLayout = false;
      const viewport = window.innerHeight;
      distance = Math.max(0, document.documentElement.scrollHeight - viewport);
      // Reserve a little travel for the last tiles on very tall screens.
      const reserve = dock ? Math.min(viewport * 0.18, distance / (sections.length + 1)) : 0;
      const readingLine = typeof offset === "number" ? viewport * offset : offset(viewport);
      stops = [0];
      for (const [index, element] of targets.entries()) {
        // Use the layout position, unaffected by the case study's entrance translation.
        const anchor = element.offsetTop - readingLine;
        const latest = distance - reserve * (sections.length - index);
        stops.push(Math.max(0, Math.min(anchor, latest)));
      }
      stops.push(distance);

      if (nativeProgress) {
        bars.forEach((bar, i) => {
          bar.style.setProperty("animation-range", `${stops[i]}px ${stops[i + 1]}px`);
          bar.toggleAttribute("data-scroll-linked", true);
        });
      }
      return true;
    }

    function updateSection() {
      frame = 0;
      if (needsLayout && !measure()) return;
      const y = Math.min(distance, Math.max(0, window.scrollY));
      const atEnd = distance > 0 && y >= distance - 0.5;
      let step = 0;
      while (distance && step < sections.length && (atEnd || y >= stops[step + 1])) step++;

      if (step !== active) {
        active = step;
        setActiveSection(sections[step - 1]?.href ?? "");
        if (!nativeProgress) {
          bars.forEach((bar, index) => {
            if (index !== step) bar.style.transform = index < step ? "scaleX(1)" : "scaleX(0)";
          });
        }
      }

      // Older browsers only need a transform on the one partially filled bar.
      if (!nativeProgress && bars[step]) {
        const span = stops[step + 1] - stops[step];
        const fraction = atEnd ? 1 : span > 0 ? (y - stops[step]) / span : 0;
        bars[step].style.transform = `scaleX(${fraction})`;
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    function invalidateLayout() {
      needsLayout = true;
      scheduleUpdate();
    }

    // Native details, font swaps and form feedback can all move the boundaries.
    const observer = new ResizeObserver(invalidateLayout);
    observer.observe(document.body);
    updateSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", invalidateLayout);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", invalidateLayout);
    };
  }, [links, offset, pathname, dock, trackSections]);

  return trackSections ? activeSection : "";
}
