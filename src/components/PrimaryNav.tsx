"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNavigation } from "@/content/navigation";
import { handleNavAnchorClick } from "@/lib/nav-scroll";
import { LogoMark } from "./LogoMark";

export function PrimaryNav() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const currentSection = pathname === "/" ? activeSection : "";

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const sections = primaryNavigation.map((item) => ({
      href: item.href,
      element: document.getElementById(item.href.split("#")[1]),
    }));

    function updateSection() {
      frame = 0;
      const readingLine = window.innerHeight * 0.4;
      let nextSection = "";

      for (const section of sections) {
        if (section.element && section.element.getBoundingClientRect().top <= readingLine) {
          nextSection = section.href;
        }
      }

      setActiveSection((previous) => previous === nextSection ? previous : nextSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  const navigationLinks = primaryNavigation.map((item) => (
    <Link
      className="site-dock__link"
      href={item.href}
      key={item.href}
      data-active={currentSection === item.href}
      aria-current={currentSection === item.href ? "location" : undefined}
      onClick={(event) => handleNavAnchorClick(event, item.href)}
    >
      {item.label}
    </Link>
  ));

  return (
    <nav className="site-dock" aria-label="Primary navigation">
      <div className="site-dock__inner">
        {navigationLinks.slice(0, 2)}
        <div className="site-dock__home">
          <LogoMark
            label="Home"
            className="site-dock__mark"
            current={pathname === "/" && !currentSection}
            onClick={(event) => {
              if (
                pathname !== "/" || event.defaultPrevented || event.button !== 0 ||
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
              ) return;

              event.preventDefault();
              window.scrollTo({ top: 0 });
              if (window.location.hash) window.history.pushState(null, "", "/");
            }}
          />
        </div>
        {navigationLinks.slice(2)}
      </div>
    </nav>
  );
}
