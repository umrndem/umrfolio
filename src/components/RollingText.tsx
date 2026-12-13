import type { CSSProperties } from "react";

// The parent link supplies a single accessible name. These visual letters
// roll through a clipped line without moving the surrounding layout.
export function RollingText({ text }: { text: string }) {
  return (
    <span className="rolling-text" aria-hidden="true">
      {[...text].map((letter, index) => (
        <span key={index} data-letter={letter} style={{ "--order": index } as CSSProperties}>
          {letter}
        </span>
      ))}
    </span>
  );
}
