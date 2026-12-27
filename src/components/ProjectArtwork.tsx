import { Forecast, TickStream } from "./artwork/Analytics";
import { Headphones } from "./artwork/Audio";
import { Publishing, Records, Education } from "./artwork/Publishing";
import { HeadControl, Journey } from "./artwork/Simulations";
import { ink } from "./artwork/inks";

const covers: Record<string, () => React.ReactNode> = {
  "ets-website": Publishing,
  sentinel: Records,
  "dua-ac": Education,
  xm6bar: Headphones,
  snakinesis: HeadControl,
  rideflow: Journey,
  datapulse: Forecast,
  "financial-tick-pipeline": TickStream,
};

// The index defines each drawing once in its project row. The large preview
// reuses those vectors. Case studies have their own self-contained drawings.
export function ProjectArtwork({ slug, reuse = false }: { slug: string; reuse?: boolean }) {
  const Cover = covers[slug];
  if (!Cover) return null;
  const id = `drawing-${slug}`;
  return (
    <svg
      className="project-artwork"
      data-project={slug}
      viewBox="0 0 600 540"
      preserveAspectRatio="xMidYMid slice"
      fill={ink}
      aria-hidden="true"
      focusable="false"
    >
      {reuse ? (
        <use href={`#${id}`} />
      ) : (
        <g id={id} className="project-artwork__drawing">
          <Cover />
        </g>
      )}
    </svg>
  );
}
