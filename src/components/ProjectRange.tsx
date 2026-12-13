import Link from "next/link";
import { homeContent } from "@/content/home";
import { projects, rangePoints } from "@/content/projects";

export function ProjectRange() {
  return (
    <section className="range-section" aria-labelledby="range-title">
      <div className="range-section__intro">
        <p className="kicker">{homeContent.range.kicker}</p>
        <h2 id="range-title">{homeContent.range.title}</h2>
        <p>{homeContent.range.description}</p>
      </div>
      <table className="range-table">
        <caption className="sr-only">Technical areas covered by each project</caption>
        <thead>
          <tr>
            <th scope="col">Project</th>
            {rangePoints.map((point) => (
              <th scope="col" key={point}>
                <span>{point}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.slug} data-project={project.slug}>
              <th scope="row">
                <Link href={`/work/${project.slug}`}>
                  {project.title} <span aria-hidden="true">↗</span>
                </Link>
              </th>
              {rangePoints.map((point) => (
                <td key={point} data-covered={project.range.includes(point)}>
                  <span className="sr-only">{project.range.includes(point) ? "Covered" : "—"}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
