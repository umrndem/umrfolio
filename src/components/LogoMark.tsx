"use client";

import Link from "next/link";
import type { MouseEventHandler } from "react";
import { BrandLogoGlyph } from "./BrandLogoGlyph";
import { BrandLogoReveal } from "./BrandLogoReveal";

type LogoMarkProps = {
  label: string;
  className?: string;
  current?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

// The mark reveals "UMRNDEM" purely on hover/focus (see globals.css). It
// collapses as soon as the pointer leaves — no persisted expanded state.
export function LogoMark({ label, className, current, onClick }: LogoMarkProps) {
  return (
    <Link
      className={className ? `site-header__mark ${className}` : "site-header__mark"}
      href="/"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      onClick={onClick ?? (() => window.scrollTo({ top: 0 }))}
    >
      <span
        className="site-header__mark-layer site-header__mark-layer--u"
        aria-hidden="true"
      >
        <BrandLogoGlyph glyph="u" />
      </span>
      <span
        className="site-header__mark-layer site-header__mark-layer--mr"
        aria-hidden="true"
      >
        <BrandLogoReveal segment="mr" />
      </span>
      <span
        className="site-header__mark-layer site-header__mark-layer--slash"
        aria-hidden="true"
      >
        <BrandLogoGlyph glyph="slash" />
      </span>
      <span
        className="site-header__mark-layer site-header__mark-layer--n"
        aria-hidden="true"
      >
        <BrandLogoGlyph glyph="n" />
      </span>
      <span
        className="site-header__mark-layer site-header__mark-layer--dem"
        aria-hidden="true"
      >
        <BrandLogoReveal segment="dem" />
      </span>
    </Link>
  );
}
