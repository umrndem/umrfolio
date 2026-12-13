// Optical widths in the two master settings. The wordmark uses the same
// straight cuts and upright strokes as the small U/N lockup.
const widths = { M: 1.23, U: 1, H: 1, A: 1.08, D: 1, R: 1, N: 1.02, E: 0.86, "/": 0.6 };
type Glyph = keyof typeof widths;

export function canSetName(name: string) {
  return (
    /^[A-Z]+ U[A-Z]+ N[A-Z]+$/i.test(name) &&
    [...name.toUpperCase()].every((letter) => letter === " " || Object.hasOwn(widths, letter))
  );
}

export function nameLines(name: string, compact: boolean) {
  const [first, middle, last] = name.toUpperCase().split(" ");
  const lines = compact ? [first, middle + "/", last] : [first, middle + "/" + last];
  const measure = compact ? 600 : 1200;
  const heights = compact ? [146, 175, 162] : [177, 177];
  const gutter = compact ? 10 : 15;
  let y = 0;
  const rows = lines.map((word, index) => {
    const letters = [...word] as Glyph[];
    const gap = compact ? 6 : 9;
    const space = measure - (letters.length - 1) * gap;
    const units = letters.reduce((sum, letter) => sum + widths[letter], 0);
    let x = 0;
    const height = heights[index];
    const row = {
      y,
      height,
      gap,
      space,
      glyphs: letters.map((letter, position) => {
        const width = (space * widths[letter]) / units;
        const accent = index === 1 && position < middle.length;
        const initial =
          index > 0 && (position === 0 || letter === "/" || word[position - 1] === "/");
        const glyph = { letter, x, width, accent, initial };
        x += width + gap;
        return glyph;
      }),
    };
    y += height + gutter;
    return row;
  });
  return { width: measure, height: y - gutter, rows };
}

export type NameLayout = ReturnType<typeof nameLines>;

// Profiles are drawn at the requested width. In particular the counters and
// stems keep their own proportions when the pointer opens the type.
export function outline(letter: Glyph, w: number, h: number, fold = 0) {
  // Keep the same path topology throughout the fold. End coordinates below
  // are the local control points of the original 178 × 170 logo.
  const toward = (start: number, end: number) => start + (end - start) * fold;
  const x = w / 2;
  const t = Math.min(h * 0.222, w * 0.313);
  const bar = Math.min(h * 0.19, t * 0.96);
  const right = w - t;
  const base = h - bar;
  switch (letter) {
    case "M": {
      const stem = Math.min(w * 0.222, h * 0.201);
      const shoulder = Math.min(w * 0.334, stem * 1.62);
      const mid = Math.min(h * 0.65, h * 0.73 - (w - h) * 0.22);
      return `M0 ${h}V0H${shoulder}L${x} ${mid}L${w - shoulder} 0H${w}V${h}H${w - stem}V${h * 0.37}L${x + stem * 0.43} ${h}H${x - stem * 0.43}L${stem} ${h * 0.37}V${h}Z`;
    }
    case "U": {
      const b = h - Math.max(bar * 1.2, Math.min(h * 0.387, w * 0.48));
      // Convert the two quadratic bends to cubic curves so their handles
      // can move independently as the lettering becomes the narrower logo.
      const stem = toward(t, (w * 22) / 75);
      const inner = toward(b, (h * 87) / 130);
      const bottom = toward(base, (h * 108) / 130);
      const ix = toward((x + 2 * t) / 3, (w * 28) / 75);
      const iy = toward((b + 2 * base) / 3, (h * 101) / 130);
      const outer = toward(b, (h * 85) / 130);
      const ox = toward(x / 3, (w * 14) / 75);
      const oy = toward((b + 2 * h) / 3, (h * 114) / 130);
      return `M0 0H${stem}V${inner}C${stem} ${iy} ${ix} ${bottom} ${x} ${bottom}C${w - ix} ${bottom} ${w - stem} ${iy} ${w - stem} ${inner}V0H${w}V${outer}C${w} ${oy} ${w - ox} ${h} ${x} ${h}C${ox} ${h} 0 ${oy} 0 ${outer}Z`;
    }
    case "H": {
      const y = h * 0.48 - bar / 2;
      return `M0 0H${t}V${y}H${right}V0H${w}V${h}H${right}V${y + bar}H${t}V${h}H0Z`;
    }
    case "A": {
      const cap = Math.min(t * 0.72, w * 0.219);
      const hole = Math.max(w * 0.096, x - t * 1.32);
      const foot = t * 1.03;
      return `M0 ${h}L${x - cap} 0H${x + cap}L${w} ${h}H${w - foot}L${w - foot - w * 0.04} ${h * 0.82}H${foot + w * 0.04}L${foot} ${h}ZM${x} ${h * 0.214}L${x - hole} ${h * 0.642}H${x + hole}Z`;
    }
    case "D": {
      const c = w * 0.445;
      return `M0 0H${c}Q${w} 0 ${w} ${h * 0.475}V${h * 0.525}Q${w} ${h} ${c} ${h}H0ZM${t} ${bar}V${base}H${c}Q${right} ${base} ${right} ${h * 0.53}V${h * 0.47}Q${right} ${bar} ${c} ${bar}Z`;
    }
    case "R": {
      const edge = w * 0.987;
      return `M0 0H${w * 0.55}Q${edge} 0 ${edge} ${h * 0.31}Q${edge} ${h * 0.536} ${w * 0.75} ${h * 0.6}L${w} ${h}H${w - t * 1.13}L${w * 0.454} ${h * 0.648}H${t}V${h}H0ZM${t} ${bar * 0.935}V${h * 0.47}H${x}Q${right} ${h * 0.47} ${right} ${h * 0.32}T${x} ${bar * 0.935}Z`;
    }
    case "N": {
      const weight = Math.min(t * 0.924, w * 0.276);
      const stem = toward(weight, (w * 22) / 79);
      const cap = toward(weight * 1.09, (w * 22) / 79);
      const knee = toward(h * 0.556, (h * 77) / 130);
      return `M0 ${h}V0H${cap}L${w - stem} ${knee}V0H${w}V${h}H${w - cap}L${stem} ${h - knee}V${h}Z`;
    }
    case "E": {
      const middle = h * 0.49 - bar / 2;
      return `M0 0H${w}V${bar}H${t}V${middle}H${w * 0.928}V${middle + bar}H${t}V${base}H${w}V${h}H0Z`;
    }
    case "/": {
      const cut = toward(w * 0.592, (w * 44) / 63);
      return `M0 ${h}L${cut} 0H${w}L${w - cut} ${h}Z`;
    }
  }
}
