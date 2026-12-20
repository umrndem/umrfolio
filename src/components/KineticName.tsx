"use client";

import { Saira } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { canSetName, glyphSetting, nameLines } from "@/lib/lettering";
import { animateLettering } from "@/systems/animate-lettering";
import { brandLogoPaths } from "./brand-logo-paths";

const saira = Saira({ axes: ["wdth"], subsets: ["latin"], display: "block" });

function Lettering({ name, compact }: { name: string; compact: boolean }) {
  const { width, height, rows } = nameLines(name, compact);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (svg.current) return animateLettering(svg.current, nameLines(name, compact));
  }, [name, compact]);

  return (
    <svg
      ref={svg}
      className={compact ? "wordmark wordmark--compact" : "wordmark wordmark--wide"}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <g className="wordmark__letters">
        {rows.map(({ y, scale, glyphs }) => (
          <g key={y} className="wordmark__line">
            {glyphs.map(({ letter, x, span, accent, initial }, index) => {
              const { transform, fontVariationSettings } = glyphSetting(
                letter, span, x, y, scale,
              );
              return (
                <text
                  key={index}
                  className={
                    letter === "/" ? "wordmark__slash" : accent ? "wordmark__accent" : undefined
                  }
                  data-initial={initial ? letter : undefined}
                  transform={transform}
                  style={{ fontVariationSettings }}
                >
                  {letter}
                </text>
              );
            })}
          </g>
        ))}
      </g>
      <g className="wordmark__lockup" visibility="hidden">
        <path className="wordmark__accent" d={brandLogoPaths.u} />
        <path className="wordmark__slash" d={brandLogoPaths.slash} />
        <path d={brandLogoPaths.n} />
      </g>
    </svg>
  );
}

export function KineticName({ name }: { name: string }) {
  const [fontUnavailable, setFontUnavailable] = useState(false);

  useEffect(() => {
    // The measured positions would overlap in a system fallback face.
    document.fonts
      .load(`800 1em ${saira.style.fontFamily}`, name)
      .catch(() => setFontUnavailable(true));
  }, [name]);

  return (
    <h1 className={`nameplate ${saira.className}`} id="hero-title">
      {!fontUnavailable && canSetName(name) ? (
        <>
          <span className="sr-only">{name}</span>
          <Lettering name={name} compact={false} />
          <Lettering name={name} compact />
        </>
      ) : (
        name
      )}
    </h1>
  );
}
