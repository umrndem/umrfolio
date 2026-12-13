import { Fragment, type CSSProperties } from "react";
import { rangePoints, type RangePoint } from "@/content/projects";

// Keep this a server component. The source module also contains non-public
// review notes, so only the diagram for the current project crosses the boundary.
export function RangeLine({ active }: { active: readonly RangePoint[] }) {
  const topics = new Intl.ListFormat("en", { type: "conjunction" }).format(active);

  return (
    <div
      className="range-line"
      role="img"
      aria-label={`Technical areas covered: ${topics}`}
      style={{ "--segments": rangePoints.length - 1 } as CSSProperties}
    >
      <p className="range-line__span">
        Covers{" "}
        {active.map((point, index) => (
          <Fragment key={point}>
            {index > 0 && <span className="range-line__span-sep"> · </span>}
            {point}
          </Fragment>
        ))}
      </p>
      <div className="range-line__body">
        <div className="range-line__track">
          {rangePoints
            .slice(0, -1)
            .map((point, index) =>
              active.includes(point) && active.includes(rangePoints[index + 1]) ? (
                <span
                  className="range-line__active"
                  key={point}
                  style={{ "--range-start": index } as CSSProperties}
                />
              ) : null,
            )}
        </div>
        <ol className="range-line__points">
          {rangePoints.map((point) => (
            <li key={point} className={active.includes(point) ? "is-active" : undefined}>
              <span className="range-line__dot" />
              <span className="range-line__label">{point}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
