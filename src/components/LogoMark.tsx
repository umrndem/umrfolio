"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import { BrandLogoGlyph } from "./BrandLogoGlyph";
import { BrandLogoReveal } from "./BrandLogoReveal";

type LogoMarkProps = {
  label: string;
  className?: string;
  current?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function LogoMark({ label, className, current, onClick }: LogoMarkProps) {
  const [preview, setPreview] = useState(false);
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  return (
    <Link
      className={className ? `site-header__mark ${className}` : "site-header__mark"}
      href="/"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      data-preview={preview || undefined}
      onPointerUp={(event) => {
        // Cancelled swipes never reach pointerup. A tap gets one complete
        // reveal without leaving an emulated hover behind on the next page.
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        window.clearTimeout(timeout.current);
        setPreview(true);
        timeout.current = window.setTimeout(() => setPreview(false), 520);
      }}
      onClick={onClick ?? (() => window.scrollTo({ top: 0 }))}
    >
      <span className="site-header__mark-art" aria-hidden="true">
        <span className="site-header__mark-layer site-header__mark-layer--u">
          <BrandLogoGlyph glyph="u" />
        </span>
        <span className="site-header__mark-layer site-header__mark-layer--mr">
          <BrandLogoReveal segment="mr" />
        </span>
        <span className="site-header__mark-layer site-header__mark-layer--slash">
          <BrandLogoGlyph glyph="slash" />
        </span>
        <span className="site-header__mark-layer site-header__mark-layer--n">
          <BrandLogoGlyph glyph="n" />
        </span>
        <span className="site-header__mark-layer site-header__mark-layer--dem">
          <BrandLogoReveal segment="dem" />
        </span>
      </span>
    </Link>
  );
}
