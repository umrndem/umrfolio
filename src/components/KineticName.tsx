"use client";

import { useEffect, useRef } from "react";
import { canSetName, nameLines, outline } from "@/lib/lettering";
import { animateLettering } from "@/systems/animate-lettering";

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
      preserveAspectRatio="none"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
    >
      {rows.map(({ y, height, glyphs }) => (
        <g key={y} className="wordmark__line">
          {glyphs.map(({ letter, x, width, accent, initial }, index) => (
            <path
              key={index}
              className={
                letter === "/" ? "wordmark__slash" : accent ? "wordmark__accent" : undefined
              }
              data-initial={initial ? letter : undefined}
              transform={`translate(${x} ${y})`}
              d={outline(letter, width, height)}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function KineticName({ name }: { name: string }) {
  return (
    <h1 className="nameplate" id="hero-title">
      {canSetName(name) ? (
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
