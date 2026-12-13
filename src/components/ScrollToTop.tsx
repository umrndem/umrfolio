"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function ScrollToTop() {
  const pathname = usePathname();
  const restoring = useRef(false);

  useEffect(() => {
    // Let Back/Forward restore the exact reading position, even when the
    // previous URL had a section hash above the project that was opened.
    function onHistoryChange() {
      restoring.current = location.pathname !== pathname;
    }
    window.addEventListener("popstate", onHistoryChange, true);
    return () => window.removeEventListener("popstate", onHistoryChange, true);
  }, [pathname]);

  useEffect(() => {
    if (restoring.current) {
      restoring.current = false;
      return;
    }

    // A new page should appear at its destination immediately. Only links
    // within the current document use the page's smooth scrolling.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
