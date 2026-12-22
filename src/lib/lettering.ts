import { brandLogoPaths } from "@/components/brand-logo-paths";

const capHeight = 688;
// The slash overhangs the cap and baseline by 55 units on each end.
const slashScale = capHeight / (capHeight + 110);

// Saira ExtraBold, 1000 units/em, at the four width masters (50, 75, 100,
// 125). Ink widths let us move space between letters without scaling type,
// measuring text on every pointer move, or shifting the outside margins.
const ink = {
  M: [481, 618, 781, 875],
  U: [298, 421, 564, 648],
  H: [296, 428, 584, 673],
  A: [338, 502, 691, 802],
  D: [291, 418, 565, 650],
  R: [315, 435, 577, 658],
  N: [299, 433, 590, 680],
  E: [218, 346, 494, 579],
  "/": [211, 319, 446, 518].map((width) => width * slashScale),
};

type Glyph = keyof typeof ink;

const commonBearing = [32, 46, 61, 71];
const bearings: Partial<Record<Glyph, number[]>> = {
  A: [7, 4, 1, 0],
  U: [28, 43, 59, 69],
};

export function canSetName(name: string) {
  return (
    /^[A-Z]+ U[A-Z]+ N[A-Z]+$/i.test(name) &&
    [...name.toUpperCase()].every((letter) => letter === " " || Object.hasOwn(ink, letter))
  );
}

function interpolate(values: number[], axis: number) {
  const position = Math.max(0, (axis - 50) / 25);
  const i = Math.min(2, Math.floor(position));
  return values[i] + (values[i + 1] - values[i]) * (position - i);
}

// Convert a requested ink width back to the font's native wdth setting.
// Correct the origin for each glyph's left side bearing.
function widthAxis(letter: Glyph, width: number) {
  const stops = ink[letter];
  const i = width < stops[1] ? 0 : width < stops[2] ? 1 : 2;
  return 50 + 25 * (i + (width - stops[i]) / (stops[i + 1] - stops[i]));
}

export function glyphSetting(letter: Glyph, width: number, x: number, y: number, size: number) {
  const axis = widthAxis(letter, width);
  const offset = interpolate(bearings[letter] ?? commonBearing, axis);
  return {
    fontVariationSettings: `"wdth" ${axis.toFixed(2)}`,
    transform: `translate(${x - offset * size} ${y + capHeight * size}) scale(${size})`,
  };
}

// Use the same three paths from the full name through the final logo.
// The Saira contours below are measured in the logo's coordinate system
// at the same four widths as the other letters.
const initialBounds = {
  U: [0, 20, 75, 130],
  "/": [52, 0, 63, 170],
  N: [99, 20, 79, 130],
} as const;
type Initial = keyof typeof initialBounds;

function contour(letter: Initial, span: number, progress: number) {
  const axis = widthAxis(letter, span);
  const at = (...masters: number[]) => interpolate(masters, axis);
  // The source coordinates follow the absolute commands of the brand path.
  function morph(path: string, source: number[]) {
    if (progress === 1) return path;
    let i = 0;
    return path.replace(/[\d.]+/g, (value) => {
      const start = source[i++];
      return (start + (Number(value) - start) * progress).toFixed(3);
    });
  }

  if (letter === "/") {
    const cut = 52 + (63 * at(107.5, 192.7, 290, 348.8) * slashScale) / span;
    return morph(brandLogoPaths.slash, [52, 170, cut, 0, 115, 0, 167 - cut, 170]);
  }
  if (letter === "N") {
    const x = (distance: number) => 99 + (79 * distance) / span;
    const stem = at(112, 150, 196.5, 218);
    return morph(brandLogoPaths.n, [
      99, 150, 20, x(at(108, 153, 211, 242)),
      x(span - stem), at(80, 81, 79, 81), 20, 178, 150,
      x(span - at(104, 141, 191, 215)), x(stem), at(85, 83, 82, 79), 150,
    ]);
  }

  // Cubic fits to the inside and outside bends of the U, mirrored at x=37.5.
  const stem = at(29.7, 28.1, 27.4, 26.5);
  const inner = at(102.8, 100, 97.3, 94.2);
  const base = at(130.45, 126.7, 122.48, 119.54);
  const ix = at(30.34, 29.1, 28.15, 27.45);
  const iy = at(129.82, 126.64, 122.21, 118.95);
  const outer = at(91.84, 91.07, 89.7, 88.9);
  const ox = at(1.31, 3.38, 2.44, 2.44);
  const oy = at(139.76, 142.57, 140, 139.54);
  return morph(brandLogoPaths.u, [
    0, 20, stem, inner,
    stem, iy, ix, base, 37.5, base,
    75 - ix, base, 75 - stem, iy, 75 - stem, inner,
    20, 75, outer,
    75, oy, 75 - ox, 151.51, 37.5, 151.51,
    ox, 151.51, 0, oy, 0, outer,
  ]);
}

export function initialSetting(
  letter: Initial, span: number, x: number, y: number, size: number,
  fold?: { left: number; top: number; unit: number; slide: number; drop: number; shape: number },
) {
  const [tx, ty, w, h] = initialBounds[letter];
  let sx = (span * size) / w;
  let sy = (capHeight * size) / h;
  if (fold) {
    x += (fold.left + tx * fold.unit - x) * fold.slide;
    y += (fold.top + ty * fold.unit - y) * fold.drop;
    sx += (fold.unit - sx) * fold.shape;
    sy += (fold.unit - sy) * fold.shape;
  }
  return {
    right: x + sx * w,
    d: contour(letter, span, fold?.shape ?? 0),
    transform: `translate(${x - tx * sx} ${y - ty * sy}) scale(${sx} ${sy})`,
  };
}

export function nameLines(name: string, compact: boolean) {
  const [first, middle, last] = name.toUpperCase().split(" ");
  const lines = compact ? [first, middle + "/", last] : [first, middle + "/" + last];
  const axes = compact ? [58, 75, 63] : [78, 62];
  const width = compact ? 600 : 1200;
  const gutter = compact ? 11 : 15;
  // Leave paint space above the caps as the font changes width. At y=0
  // the first row can leave a hairline along the SVG viewport edge.
  let y = 4;
  const rows = lines.map((word, index) => {
    const letters = [...word] as Glyph[];
    const gap = compact ? 6 : 9;
    const spans = letters.map((letter) => interpolate(ink[letter], axes[index]));
    const scale = (width - (letters.length - 1) * gap) / spans.reduce((a, b) => a + b);
    let x = 0;
    const row = {
      y,
      scale,
      gap,
      height: capHeight * scale,
      glyphs: letters.map((letter, position) => {
        const span = spans[position];
        const accent = index === 1 && position < middle.length;
        const initial: Initial | null =
          (index === 1 && position === 0 && letter === "U") ||
          letter === "/" ||
          (index > 0 && letter === "N" && (position === 0 || word[position - 1] === "/"))
            ? letter
            : null;
        const spare = span - ink[letter][0];
        const room = ink[letter][3] - span;
        const glyph = { letter, x, span, spare, room, accent, initial };
        x += span * scale + gap;
        return glyph;
      }),
    };
    y += row.height + gutter;
    return row;
  });
  // Include the small overshoot on the curved base of U.
  return { width, height: y - gutter + 3, rows };
}

export type NameLayout = ReturnType<typeof nameLines>;

// The highlighted letter can take only the space its neighbors can give.
// This keeps even the narrowest mobile line within the designed axis range.
export function redistribute(row: NameLayout["rows"][number], focus: number[]) {
  const give = row.glyphs.map(({ spare }, i) => spare * (1 - focus[i]));
  const take = row.glyphs.map(({ room }, i) => room * focus[i]);
  const available = give.reduce((a, b) => a + b);
  const wanted = take.reduce((a, b) => a + b);
  const transfer = Math.min(available, wanted);
  return row.glyphs.map(({ span }, i) =>
    span + transfer * (take[i] / (wanted || 1) - give[i] / (available || 1)),
  );
}
