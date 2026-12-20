export const capHeight = 688;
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
  "/": [28, 10, -11, -23],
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
export function glyphSetting(letter: Glyph, width: number, x: number, y: number, size: number) {
  const stops = ink[letter];
  const i = width < stops[1] ? 0 : width < stops[2] ? 1 : 2;
  const axis = 50 + 25 * (i + (width - stops[i]) / (stops[i + 1] - stops[i]));
  const offset = interpolate(bearings[letter] ?? commonBearing, axis);
  const scale = letter === "/" ? size * slashScale : size;
  const baseline = letter === "/" ? capHeight + 55 : capHeight;
  return {
    fontVariationSettings: `"wdth" ${axis.toFixed(2)}`,
    transform: `translate(${x - offset * scale} ${y + baseline * scale}) scale(${scale})`,
  };
}

export function nameLines(name: string, compact: boolean) {
  const [first, middle, last] = name.toUpperCase().split(" ");
  const lines = compact ? [first, middle + "/", last] : [first, middle + "/" + last];
  const axes = compact ? [58, 75, 63] : [78, 62];
  const width = compact ? 600 : 1200;
  const gutter = compact ? 11 : 15;
  let y = 0;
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
        const initial =
          index > 0 && (position === 0 || letter === "/" || word[position - 1] === "/");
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
