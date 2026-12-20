import { capHeight, glyphSetting, redistribute, type NameLayout } from "@/lib/lettering";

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
    Array.from(line.querySelectorAll("text")),
  );
  const unit = rows.at(-1)!.height / 170;
  const letters = svg.querySelector<SVGGElement>(".wordmark__letters")!;
  const lockup = svg.querySelector<SVGGElement>(".wordmark__lockup")!;
  const left = (width - 178 * unit) / 2;
  const top = height - 170 * unit;
  lockup.setAttribute("transform", `translate(${left} ${top}) scale(${unit})`);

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
    const fold = ramp(scroll, 0, 0.83);
    // A single moving edge reveals the actual logo once the initials meet.
    // Keep each side opaque so the two sets of contours never ghost.
    const reveal = ramp(scroll, 0.83, 1);
    const edge = left + reveal * 178 * unit;
    letters.style.clipPath = reveal ? `inset(0 0 0 ${edge}px) view-box` : "";
    letters.setAttribute("visibility", reveal === 1 ? "hidden" : "visible");
    lockup.setAttribute("visibility", reveal ? "visible" : "hidden");
    lockup.style.clipPath = `inset(0 ${(1 - reveal) * 100}% 0 0) fill-box`;

    for (const [i, row] of rows.entries()) {
      const dy = (row.y + row.height / 2 - y) / row.height;
      const focus = row.glyphs.map(({ x: start, span }) => {
        const dx = (start + span * row.scale / 2 - x) / width;
        return clamp(Math.exp(-dx * dx * 90 - dy * dy * 1.7) * force * (1 - fold));
      });
      const spans = redistribute(row, focus);
      let pen = 0;
      for (const [j, glyph] of row.glyphs.entries()) {
        const text = lines[i][j];
        const letter = glyph.letter;
        let px = pen;
        let py = row.y;
        let scale = row.scale;
        let span = spans[j];
        let fade = 0;
        if (i === 0) {
          fade = ramp(scroll, 0.15, 0.58);
        } else if (glyph.initial && (letter === "U" || letter === "/" || letter === "N")) {
          const [tx, ty, tw, th] = initials[letter];
          // On the narrow layout, clear space for the second row to land.
          const slide = compact && letter === "N" ? ramp(scroll, 0, 0.6) : fold;
          const drop = compact && letter !== "N" ? ramp(scroll, 0.37, 0.83) : fold;
          px = mix(pen, left + tx * unit, slide);
          py = mix(row.y, top + ty * unit, drop);
          scale = mix(scale, (th * unit) / capHeight, fold);
          span = mix(span, (tw * capHeight) / th, fold);
        } else {
          const slide = compact && i === 2 ? ramp(scroll, 0, 0.6) : fold;
          px = mix(pen, left + (glyph.accent ? 72 : 178) * unit, slide);
          scale *= 1 - slide;
          py += row.height * slide * 0.5;
          fade = ramp(slide, 0.02, 0.38);
        }
        text.setAttribute("opacity", String(1 - fade));
        if (fade < 1) {
          const { fontVariationSettings, transform } = glyphSetting(letter, span, px, py, scale);
          text.style.fontVariationSettings = fontVariationSettings;
          text.setAttribute("transform", transform);
        }
        pen += spans[j] * row.scale + row.gap;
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
    const intro = clamp((now - started) / 1650);
    if (intro < 1) {
      // Follow the red given name into the surname, one letter at a time.
      const position = intro * (compact ? 2 : 1);
      const row = rows[position < 1 ? 1 : 2];
      pointer.x = ((position % 1) * 1.25 - 0.125) * width;
      pointer.y = row.y + row.height / 2;
      pointer.force = ramp(intro, 0, 0.13) * (1 - ramp(intro, 0.87, 1));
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
    const documentTop = rect.top + window.scrollY;
    const start = Math.min(window.innerHeight * 0.18, documentTop);
    foldStart = documentTop - start;
    foldDistance = start + rect.height * 0.33;
    followScroll();
    if (!wasVisible) {
      scroll = scrollTarget;
      window.addEventListener("scroll", followScroll, { passive: true });
      schedule();
    }
  }

  function shape(event: PointerEvent) {
    if (!visible || motion.matches) return;
    const finger = event.pointerType === "touch";
    started = -Infinity;
    const rect = svg.getBoundingClientRect();
    const scale = Math.min(rect.width / width, rect.height / height);
    target.x = (event.clientX - rect.left - rect.width / 2) / scale + width / 2;
    target.y = (event.clientY - rect.top - rect.height / 2 - (finger ? 10 : 0)) / scale + height / 2;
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
