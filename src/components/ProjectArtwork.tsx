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

type ArtworkProps = {
  slug: string;
  source?: boolean;
  reuse?: boolean;
};

export function ProjectArtwork({ slug, source, reuse }: ArtworkProps) {
  const Cover = covers[slug];
  if (!Cover) return null;
  const id = `drawing-${slug}`;
  const drawing = (
    <g id={id} className="project-artwork__drawing">
      <Cover />
    </g>
  );

  // Keep paint servers out of display:none ancestors at every breakpoint.
  if (source) {
    return (
      <svg width="0" height="0" className="project-artwork-source" aria-hidden="true" focusable="false">
        <defs>{drawing}</defs>
      </svg>
    );
  }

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
      {reuse ? <use href={`#${id}`} /> : drawing}
    </svg>
  );
}
