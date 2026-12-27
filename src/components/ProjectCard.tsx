import Link from "next/link";
import { LinkArrow } from "@/components/LinkArrow";
import { visibilityLabels, type Project } from "@/content/projects";
import { ContentImage } from "./ContentImage";
import { ProjectArtwork } from "./ProjectArtwork";
import { RangeLine } from "./RangeLine";
import { TechnologyBadge } from "./TechnologyBadge";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectHeading({ project }: { project: Project }) {
  return (
    <h3>
      {project.title}
      <span className="project-card__eyebrow">{project.eyebrow}</span>
    </h3>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <div className="project-entry" data-project={project.slug} data-project-index={index}>
      <ProjectArtwork slug={project.slug} source />
      <Link className="project-direct" href={`/work/${project.slug}`}>
        <ProjectArtwork slug={project.slug} reuse />
        <ProjectHeading project={project} />
        <svg
          className="project-direct__arrow"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M4 20 20 4M5 4h15v15" />
        </svg>
      </Link>
      <ProjectDisclosure project={project} index={index} />
    </div>
  );
}

function ProjectDisclosure({ project, index }: ProjectCardProps) {
  const curated = project.homepageTechnologies;
  const isCurated = (label: string) => !curated || curated.includes(label);

  const coreItems = project.technologies.filter(isCurated);
  const deploymentItems = (project.deployment ?? []).filter(isCurated);
  const integrationItems = (project.integrations ?? []).filter(isCurated);

  return (
    <details className="project-card" id={`project-${project.slug}`}>
      <summary className="project-card__row">
        <ProjectArtwork slug={project.slug} reuse />
        <span className="project-card__number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ProjectHeading project={project} />
        <span className="project-card__toggle" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
        <span className="sr-only">Project overview</span>
      </summary>
      <div className="project-card__detail">
        <div className="project-card__body">
          <p className="project-card__summary">{project.summary}</p>
          <dl className="project-card__facts">
            <div>
              <dt>Context</dt>
              <dd>{project.context}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{project.period}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.stage}</dd>
            </div>
            <div>
              <dt>Visibility</dt>
              <dd>{visibilityLabels[project.visibility]}</dd>
            </div>
          </dl>
        </div>

        {project.coverImage ? (
          <ContentImage
            asset={project.coverImage}
            className="project-card__media"
            sizes="(max-width: 960px) 100vw, 82rem"
          />
        ) : null}

        <RangeLine active={project.range} />

        <div className="project-card__footer">
          <div className="project-card__stack">
            <ul aria-label={`${project.title} core stack`}>
              {coreItems.map((technology) => (
                <li key={technology}>
                  <TechnologyBadge name={technology} />
                </li>
              ))}
            </ul>

            {deploymentItems.length > 0 ? (
              <ul
                className="project-card__stack-row project-card__stack-row--secondary"
                aria-label={`${project.title} deployment and services`}
              >
                {deploymentItems.map((item) => (
                  <li key={item}>
                    <TechnologyBadge name={item} secondary />
                  </li>
                ))}
              </ul>
            ) : null}

            {integrationItems.length > 0 ? (
              <ul
                className="project-card__stack-row project-card__stack-row--secondary"
                aria-label={`${project.title} security and integrations`}
              >
                {integrationItems.map((item) => (
                  <li key={item}>
                    <TechnologyBadge name={item} secondary />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="project-card__actions">
            {project.liveUrl ? (
              <a
                className="project-card__live-link"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
              >
                <span>Visit live website</span>
                <LinkArrow />
              </a>
            ) : null}

            <Link className="text-link" href={`/work/${project.slug}`}>
              Read case study <LinkArrow />
            </Link>
          </div>
        </div>
      </div>
    </details>
  );
}
