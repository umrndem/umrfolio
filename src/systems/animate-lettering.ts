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
  let foldStart = 0;
  let foldDistance = 1;
  let visible = false;
  let touch: { id: number; x: number; y: number; dragging: boolean } | null = null;
  let pulse = 0;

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

  function followScroll() {
    const next = clamp((window.scrollY - foldStart) / foldDistance);
    if (next === scrollTarget) return;
    scrollTarget = next;
    schedule();
  }

  function measure() {
    if (motion.matches) return;
    const rect = svg.getBoundingClientRect();
    const wasVisible = visible;
    visible = rect.width > 0 && rect.bottom >= 0 && rect.top <= window.innerHeight;
    if (!visible) {
      window.removeEventListener("scroll", followScroll);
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
    const documentTop = rect.top + window.scrollY;
    const start = Math.min(window.innerHeight * 0.18, documentTop);
    foldStart = documentTop - start;
    foldDistance = start + rect.height * 0.33;
    followScroll();
    if (!wasVisible) {
      scroll = scrollTarget;
      window.addEventListener("scroll", followScroll, { passive: true });
    }
    if (!wasVisible || resized) schedule();
  }

  function shape(event: PointerEvent) {
    if (!visible || motion.matches) return;
    const finger = event.pointerType === "touch";
    started = -Infinity;
    const rect = svg.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width) * width;
    target.y = ((event.clientY - rect.top - (finger ? 10 : 0)) / rect.height) * height;
    if (pointer.force < 0.01) {
      pointer.x = target.x;
      pointer.y = target.y;
    }
    target.force = finger ? 0.82 : 1.15;
    schedule();
  }

  function release() {
    window.clearTimeout(pulse);
    touch = null;
    target.force = 0;
    schedule();
  }

  function start(event: PointerEvent) {
    if (motion.matches) return;
    if (event.pointerType !== "touch") return shape(event);
    if (svg.hasAttribute("data-zoomed")) return;
    started = -Infinity;
    target.x = pointer.x;
    target.y = pointer.y;
    release();
    if (event.isPrimary) {
      touch = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    }
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "touch") return shape(event);
    if (!touch || event.pointerId !== touch.id) return;
    // Wait for clear sideways intent. A vertical scroll or a pinch belongs
    // entirely to the browser and never starts a lettering effect.
    if (!touch.dragging) {
      const dx = Math.abs(event.clientX - touch.x);
      const dy = Math.abs(event.clientY - touch.y);
      if (Math.max(dx, dy) < 8) return;
      if (dx <= dy * 1.2) return release();
      touch.dragging = true;
    }
    shape(event);
  }

  function end(event: PointerEvent) {
    if (!touch || event.pointerId !== touch.id) return;
    if (touch.dragging) return release();
    touch = null;
    shape(event);
    pulse = window.setTimeout(release, 145);
  }

  function resetMotion() {
    window.removeEventListener("scroll", followScroll);
    release();
    cancelAnimationFrame(frame);
    frame = 0;
    started = -Infinity;
    scroll = scrollTarget = 0;
    visible = false;
    pointer.force = target.force = 0;
    if (motion.matches) draw(0, 0, 0);
    else measure();
  }

  // Once zoomed, a sideways swipe should pan the viewport, too.
  function syncZoom() {
    const zoomed = (window.visualViewport?.scale ?? 1) > 1;
    svg.toggleAttribute("data-zoomed", zoomed);
    if (zoomed && touch) release();
  }

  // Only the on-screen layout listens for scrolling. The fold uses cached
  // document coordinates so scrolling never has to measure either SVG.
  const intersection = new IntersectionObserver(measure);
  intersection.observe(svg);
  measure();
  syncZoom();
  const controller = new AbortController();
  const { signal } = controller;
  window.visualViewport?.addEventListener("resize", syncZoom, { signal });
  svg.addEventListener("pointermove", move, { signal });
  svg.addEventListener("pointerdown", start, { signal });
  svg.addEventListener("pointerup", end, { signal });
  svg.addEventListener(
    "pointerleave",
    (event) => {
      if (event.pointerType !== "touch") release();
    },
    { signal },
  );
  svg.addEventListener("pointercancel", release, { signal });
  window.addEventListener("resize", measure, { signal });
  motion.addEventListener("change", resetMotion, { signal });
  return () => {
    intersection.disconnect();
    window.removeEventListener("scroll", followScroll);
    cancelAnimationFrame(frame);
    window.clearTimeout(pulse);
    controller.abort();
  };
}
