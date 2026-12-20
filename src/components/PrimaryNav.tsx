"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useActiveSection } from "@/systems/use-active-section";
import { primaryNavigation } from "@/content/navigation";
import { handleNavAnchorClick } from "@/lib/nav-scroll";
import { NavigationGlyph } from "./NavigationGlyph";
import { LogoMark } from "./LogoMark";
import { RollingText } from "./RollingText";

// A local track follows the animated width of its tile, even mid-hover.
function Progress() {
  return <span className="site-dock__progress" aria-hidden="true" />;
}

export function PrimaryNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const dock = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(primaryNavigation, 0.4, dock);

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
      {isHome && <Progress />}
      <NavigationGlyph
        id={href.split("#")[1]}
        className={`site-dock__glyph site-dock__glyph--${href.split("#")[1]}`}
      />
      <RollingText text={label} />
    </Link>
  ));

  return (
    <nav className="site-dock" aria-label="Primary navigation" ref={dock}>
      {!isHome && <Progress />}
      <div className="site-dock__home">
        {isHome && <Progress />}
        <LogoMark
          label="Home"
          className="site-dock__mark"
          current={isHome && !activeSection}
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
      {links}
    </nav>
  );
}
