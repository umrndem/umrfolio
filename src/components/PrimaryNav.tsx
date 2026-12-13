"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useActiveSection } from "@/systems/use-active-section";
import { primaryNavigation, sectionIds } from "@/content/navigation";
import { handleNavAnchorClick } from "@/lib/nav-scroll";
import { LogoMark } from "./LogoMark";
import { RollingText } from "./RollingText";

function NavigationGlyph({ id }: { id: string }) {
  return (
    <svg
      className={`site-dock__glyph site-dock__glyph--${id}`}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="currentColor"
    >
      {id === sectionIds.work && (
        <>
          <path d="M1 1h9v9H1z" />
          <path d="M14 1h9v9h-9z" />
          <path d="M14 14h9v9h-9z" />
          <path d="M1 14h9v9H1z" />
        </>
      )}
      {id === sectionIds.approach && (
        <>
          <path d="M0 22 5 2h4L4 22Z" />
          <path d="M7.5 22 12.5 2h4l-5 20Z" />
          <path d="M15 22 20 2h4l-5 20Z" />
        </>
      )}
      {id === sectionIds.about && (
        <path d="M10 0h4v7.2l5.1-5.1L22 5l-5 5h7v4h-7l5 5-2.9 2.9-5.1-5.1V24h-4v-7.2l-5.1 5.1L2 19l5-5H0v-4h7L2 5l2.9-2.9L10 7.2Z" />
      )}
      {id === sectionIds.contact && (
        <path d="M2 12h16m-7-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="3" />
      )}
    </svg>
  );
}

export function PrimaryNav() {
  const pathname = usePathname();
  const progress = useRef<HTMLSpanElement>(null);
  const current = useActiveSection(primaryNavigation, 0.4, progress);
  const isWork = pathname.startsWith("/work/") || pathname === "/open-source";
  const activeSection = current || (isWork ? `/#${sectionIds.work}` : "");

  const links = primaryNavigation.map(({ href, label }) => (
    <Link
      className="site-dock__link"
      data-section={href.split("#")[1]}
      href={href}
      key={href}
      aria-label={label}
      aria-current={activeSection === href ? "location" : undefined}
      onClick={(event) => handleNavAnchorClick(event, href)}
    >
      <NavigationGlyph id={href.split("#")[1]} />
      <RollingText text={label} />
    </Link>
  ));

  return (
    <nav className="site-dock" aria-label="Primary navigation">
      <span className="site-dock__progress" ref={progress} aria-hidden="true" />
      <div className="site-dock__group">{links.slice(0, 2)}</div>
      <div className="site-dock__home">
        <LogoMark
          label="Home"
          className="site-dock__mark"
          current={pathname === "/" && !activeSection}
          onClick={(event) => {
            if (
              pathname !== "/" ||
              event.defaultPrevented ||
              event.button !== 0 ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            )
              return;

            event.preventDefault();
            window.scrollTo({ top: 0 });
            if (window.location.hash) window.history.pushState(null, "", "/");
          }}
        />
      </div>
      <div className="site-dock__group">{links.slice(2)}</div>
    </nav>
  );
}
