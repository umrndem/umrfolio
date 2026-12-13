// All palette choices live in globals.css. SVG presentation attributes use
// these roles inside both the full-size illustration and its <use> copies.
export const ink = "var(--print-ink)";
export const paper = "var(--print-paper)";
export const accent = "var(--print-accent)";
export const light = "var(--print-light)";
export const tone = "var(--print-tone)";
export const steps = (count: number) => Array.from({ length: count }, (_, i) => i);
