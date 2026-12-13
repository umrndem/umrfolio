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
    // Native fragment links create entries without the App Router's state.
    // Replace that entry in place through Next's history adapter so Back
    // restores the page as well as its URL. Keep native focus and :target.
    function keepFragmentRoute() {
      if (history.state === null) history.replaceState(null, "", location.href);
    }

    window.addEventListener("hashchange", keepFragmentRoute);
    window.addEventListener("popstate", onHistoryChange, true);
    return () => {
      window.removeEventListener("hashchange", keepFragmentRoute);
      window.removeEventListener("popstate", onHistoryChange, true);
    };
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
