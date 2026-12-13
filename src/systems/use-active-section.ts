"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type RefObject } from "react";

export function useActiveSection(
  links: readonly { href: string }[],
  offset: number,
  progress?: RefObject<HTMLSpanElement | null>,
) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;
    const sections = links.map(({ href }) => ({
      href,
      element: document.getElementById(href.split("#")[1]),
    }));

    function updateSection() {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const position = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      const readingLine = window.innerHeight * offset;
      let nextSection = "";

      for (const { element, href } of sections) {
        if (element && (element.getBoundingClientRect().top <= readingLine || position >= 0.999)) {
          nextSection = href;
        }
      }

      if (progress?.current) progress.current.style.transform = `scaleX(${position})`;
      setActiveSection(nextSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    // Native details and form feedback change the page length even without a scroll.
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [links, offset, pathname, progress]);

  return activeSection;
}
