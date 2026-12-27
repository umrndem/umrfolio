import { homeContent } from "@/content/home";
import { projects, rangePoints } from "@/content/projects";
import { RangeMatrix } from "./RangeMatrix";

export function ProjectRange() {
  return (
    <section className="range-section" aria-labelledby="range-title">
      <div className="range-section__intro">
        <h2 id="range-title">{homeContent.range.title}</h2>
        <p>
          {homeContent.range.description}{" "}
          <span className="range-section__hint">{homeContent.range.filterHint}</span>
        </p>
      </div>
      <RangeMatrix
        topics={rangePoints}
        rows={projects.map(({ slug, title, range }) => ({ slug, title, range }))}
      />
    </section>
  );
}
