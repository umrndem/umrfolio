import { glyphSetting, initialSetting, redistribute, type NameLayout } from "@/lib/lettering";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ramp(value: number, from: number, to: number) {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

export function animateLettering(svg: SVGSVGElement, layout: NameLayout) {
  const { width, height, rows } = layout;
  const compact = rows.length === 3;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const lines = Array.from(svg.querySelectorAll(".wordmark__line"), (line) =>
    Array.from(line.querySelectorAll<SVGElement>("text, path")),
  );
  const unit = rows.at(-1)!.height / 170;
  const left = (width - 178 * unit) / 2;
  const top = height - 170 * unit;

  const target = { x: 0, y: 0, force: 0 };
  const pointer = { ...target };
  let frame = 0;
  let lastTime = 0;
  let started = performance.now();
  let scroll = 0;
  let scrollTarget = 0;
  let velocity = 0;
  let foldStart = 0;
  let foldDistance = 1;
  let visible = false;
  let touch: { id: number; x: number; y: number; dragging: boolean } | null = null;
  let pulse = 0;

  function draw(x: number, y: number, force: number) {
    const fold = ramp(scroll, 0, 1);
    const shape = ramp(scroll, 0.1, 1);
    // The N starts on a separate line on phones. Bring it across before
    // letting the U and slash settle into the space on its left.
    const bottomSlide = compact ? ramp(scroll, 0, 0.65) : fold;
    const upperSlide = compact ? ramp(scroll, 0, 0.76) : fold;
    const drop = compact ? ramp(scroll, 0.44, 1) : fold;
    const slashSlide = compact ? ramp(scroll, 0, 0.69) : fold;

    for (const [i, row] of rows.entries()) {
      const dy = (row.y + row.height / 2 - y) / row.height;
      const focus = row.glyphs.map(({ x: start, span }) => {
        const dx = (start + span * row.scale / 2 - x) / width;
        return clamp(Math.exp(-dx * dx * 90 - dy * dy * 1.7) * force * (1 - fold));
      });
      const spans = redistribute(row, focus);
      let pen = 0;
      let initialEnd = 0;
      let foldedEnd = 0;
      for (const [j, glyph] of row.glyphs.entries()) {
        const node = lines[i][j];
        const span = spans[j];
        if (glyph.initial) {
          const last = glyph.initial === "N";
          const settings = initialSetting(glyph.initial, span, pen, row.y, row.scale, {
            left, top, unit, shape,
            slide: last ? bottomSlide : glyph.initial === "/" ? slashSlide : upperSlide,
            drop: last ? fold : drop,
          });
          initialEnd = pen + span * row.scale;
          foldedEnd = settings.right;
          node.setAttribute("d", settings.d);
          node.setAttribute("transform", settings.transform);
        } else {
          const slide = i === 0 ? 0 : i === 2 ? bottomSlide : upperSlide;
          const fade = i === 0 ? ramp(scroll, 0.12, 0.62) : ramp(slide, 0.02, 0.43);
          node.setAttribute("opacity", String(1 - fade));
          if (fade < 1) {
            // Keep the trailing letters attached to their moving initial.
            // The middle name has less room as the slash approaches.
            const shrink = glyph.accent ? slide * 1.14 : slide;
            const px = foldedEnd + (pen - initialEnd) * (1 - shrink);
            const py = row.y + row.height * shrink * 0.5;
            const { fontVariationSettings, transform } = glyphSetting(
              glyph.letter, span, px, py, row.scale * (1 - shrink),
            );
            node.style.fontVariationSettings = fontVariationSettings;
            node.setAttribute("transform", transform);
          }
        }
        pen += spans[j] * row.scale + row.gap;
      }
    }
  }

  function update(now: number) {
    frame = 0;
    const dt = now - lastTime > 80 ? 16 : Math.max(0, now - lastTime);
    lastTime = now;
    // Critically damp the drawing so a wheel step or reversal keeps its
    // velocity. The page itself always follows the browser's native scroll.
    const delta = scroll - scrollTarget;
    const decay = Math.exp(-dt / 38);
    const change = velocity + delta / 38;
    scroll = scrollTarget + (delta + change * dt) * decay;
    velocity = (velocity - (change * dt) / 38) * decay;
    if (Math.abs(scroll - scrollTarget) < 0.0002 && Math.abs(velocity) < 0.00001) {
      scroll = scrollTarget;
      velocity = 0;
    }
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
    if (intro < 1 || shifting || scroll !== scrollTarget || velocity) schedule();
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
    const start = Math.min(window.innerHeight * 0.25, documentTop);
    foldStart = documentTop - start;
    foldDistance = start + rect.height * 0.33;
    followScroll();
    if (!wasVisible) {
      scroll = scrollTarget;
      velocity = 0;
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
    scroll = scrollTarget = velocity = 0;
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
