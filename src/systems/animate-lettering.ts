import { outline, type NameLayout } from "@/lib/lettering";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ramp(value: number, from: number, to: number) {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

// Positions on the original 178 × 170 U/N drawing.
const initials = {
  U: [0, 20, 75, 130],
  "/": [52, 0, 63, 170],
  N: [99, 20, 79, 130],
} as const;

export function animateLettering(svg: SVGSVGElement, layout: NameLayout) {
  const { width, height, rows } = layout;
  const compact = rows.length === 3;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const lines = Array.from(svg.querySelectorAll(".wordmark__line"), (line) =>
    Array.from(line.querySelectorAll("path")),
  );
  const unit = rows.at(-1)!.height / 170;
  let horizontalUnit = unit;
  const top = height - 170 * unit;

  const target = { x: 0, y: 0, force: 0 };
  const pointer = { ...target };
  let frame = 0;
  let lastTime = 0;
  let started = performance.now();
  let scroll = 0;
  let scrollTarget = 0;
  let visible = false;

  function draw(x: number, y: number, force: number) {
    const fold = ramp(scroll, 0, 1);
    const left = (width - 178 * horizontalUnit) / 2;
    for (const [i, row] of rows.entries()) {
      // Distribute a fixed line measure around the pointer. Redrawing outlines
      // at their new widths keeps the stems and counters optically consistent.
      const dy = (row.y + row.height / 2 - y) / row.height;
      const spans = row.glyphs.map(({ x: start, width: span }) => {
        const dx = (start + span / 2 - x) / width;
        return span * (1 + Math.exp(-dx * dx * 64 - dy * dy * 1.4) * force);
      });
      const fit = row.space / spans.reduce((a, b) => a + b, 0);
      let pen = 0;
      for (const [j, glyph] of row.glyphs.entries()) {
        const path = lines[i][j];
        const span = spans[j] * fit;
        const letter = glyph.letter;
        let px = pen;
        let py = row.y;
        let w = span;
        let h = row.height;
        let fade = 0;
        if (i === 0) {
          // Leave the frame a little ahead of the two initials.
          py -= fold * h * 0.76;
          fade = ramp(scroll, 0.24, 0.7);
        } else if (glyph.initial && (letter === "U" || letter === "/" || letter === "N")) {
          const [tx, ty, tw, th] = initials[letter];
          // In three lines N starts underneath U. Clear a landing place on
          // the left before bringing the upper line down to the baseline.
          const slide = compact && letter === "N" ? ramp(scroll, 0, 0.74) : fold;
          const drop = compact && letter !== "N" ? ramp(scroll, 0.51, 1) : fold;
          px = mix(pen, left + tx * horizontalUnit, slide);
          py = mix(row.y, top + ty * unit, drop);
          w = mix(span, tw * horizontalUnit, slide);
          h = mix(row.height, th * unit, fold);
        } else {
          const slide = compact && i === 2 ? ramp(scroll, 0, 0.74) : fold;
          px = mix(pen, left + (glyph.accent ? 72 : 178) * horizontalUnit, slide);
          w = span * (1 - slide);
          fade = ramp(slide, 0.18, 0.59);
        }
        path.setAttribute("opacity", String(1 - fade));
        if (fade < 1) {
          path.setAttribute("transform", `translate(${px} ${py})`);
          path.setAttribute("d", outline(letter, w, h, glyph.initial ? fold : 0));
        }
        pen += span + row.gap;
      }
    }
  }

  function update(now: number) {
    frame = 0;
    const dt = Math.min(50, now - lastTime);
    lastTime = now;
    // Only ease the drawing. The document retains native scroll and inertia.
    scroll = mix(scroll, scrollTarget, 1 - Math.exp(-dt / 40));
    if (Math.abs(scroll - scrollTarget) < 0.0002) scroll = scrollTarget;
    const intro = clamp((now - started) / 1350);
    if (intro < 1) {
      pointer.x = (intro * 1.4 - 0.2) * width;
      pointer.y = height * intro;
      pointer.force = Math.sin(Math.PI * intro) * 1.2;
    } else {
      const follow = 1 - Math.exp(-dt / 73);
      for (const key of ["x", "y", "force"] as const) {
        pointer[key] = mix(pointer[key], target[key], follow);
      }
      if (pointer.force < 0.001 && !target.force) pointer.force = 0;
    }
    draw(pointer.x, pointer.y, pointer.force);
    const shifting =
      Math.abs(target.force - pointer.force) > 0.001 ||
      (target.force > 0 && Math.hypot(target.x - pointer.x, target.y - pointer.y) > 0.2);
    if (intro < 1 || shifting || scroll !== scrollTarget) schedule();
  }

  function schedule() {
    if (visible && !frame && !motion.matches) frame = requestAnimationFrame(update);
  }

  function measure() {
    if (motion.matches) return;
    const rect = svg.getBoundingClientRect();
    const wasVisible = visible;
    visible = rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
    if (!visible) {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer.force = target.force = 0;
      return;
    }
    // The name can grow taller or shallower to fit its viewport. Compensate
    // on the horizontal axis so the final U/N keeps the original proportions.
    const nextUnit = (unit * rect.height * width) / (height * rect.width);
    const resized = horizontalUnit !== nextUnit;
    horizontalUnit = nextUnit;
    const start = Math.min(window.innerHeight * 0.18, rect.top + window.scrollY);
    const next = clamp((start - rect.top) / (start + rect.height * 0.33));
    if (!wasVisible) scroll = next;
    if (!wasVisible || resized || next !== scrollTarget) {
      scrollTarget = next;
      schedule();
    }
  }

  function move(event: PointerEvent) {
    if (motion.matches) return;
    started = -Infinity;
    const rect = svg.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width) * width;
    target.y = ((event.clientY - rect.top) / rect.height) * height;
    if (pointer.force < 0.01) {
      pointer.x = target.x;
      pointer.y = target.y;
    }
    target.force = 1.15;
    schedule();
  }

  function release() {
    target.force = 0;
    schedule();
  }

  function resetMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    started = -Infinity;
    scroll = scrollTarget = 0;
    visible = false;
    pointer.force = target.force = 0;
    if (motion.matches) draw(0, 0, 0);
    else measure();
  }

  measure();
  const controller = new AbortController();
  const { signal } = controller;
  svg.addEventListener("pointermove", move, { signal });
  svg.addEventListener("pointerdown", move, { signal });
  svg.addEventListener("pointerleave", release, { signal });
  svg.addEventListener("pointercancel", release, { signal });
  window.addEventListener("scroll", measure, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  motion.addEventListener("change", resetMotion, { signal });
  return () => {
    cancelAnimationFrame(frame);
    controller.abort();
  };
}
