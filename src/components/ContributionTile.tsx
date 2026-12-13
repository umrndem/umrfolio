"use client";

import type { ReactNode } from "react";

// Measure once on entry. The fill stays anchored there while the pointer moves.
function placeFill(tile: HTMLElement, x: number, y: number) {
  const { left, top, width, height } = tile.getBoundingClientRect();
  tile.style.setProperty("--entry-x", `${((x - left) / width) * 100}%`);
  tile.style.setProperty("--entry-y", `${((y - top) / height) * 100}%`);
}

export function ContributionTile({ children }: { children: ReactNode }) {
  return (
    <article
      onPointerEnter={({ currentTarget, clientX, clientY, pointerType }) => {
        currentTarget.toggleAttribute("data-touch", pointerType === "touch");
        placeFill(currentTarget, clientX, clientY);
      }}
      onFocus={({ currentTarget, target }) => {
        if (!target.matches(":focus-visible")) return;
        const icon = currentTarget.querySelector("svg")?.getBoundingClientRect();
        if (icon) placeFill(currentTarget, icon.left + icon.width / 2, icon.top + icon.height / 2);
      }}
    >
      {children}
    </article>
  );
}
