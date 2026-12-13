import Link from "next/link";
import { ApproachDiagram } from "@/components/ApproachDiagram";
import { ContributionTile } from "@/components/ContributionTile";
import { KineticName } from "@/components/KineticName";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectRange } from "@/components/ProjectRange";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { StructuredData } from "@/components/StructuredData";
import { homeContent } from "@/content/home";
import { openSourceLink, sectionIds } from "@/content/navigation";
import { featuredContributions } from "@/content/open-source";
import { profile, socialLinks } from "@/content/profile";
import { projects } from "@/content/projects";
import { getSiteUrl, siteSettings } from "@/content/site-settings";
import { buildPersonStructuredData } from "@/lib/structured-data";

export default function Home() {
  const structuredData = buildPersonStructuredData({
    profile,
    socialLinks,
    siteUrl: getSiteUrl(),
    description: siteSettings.description,
  });

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData value={structuredData} />
      <section className="hero" aria-labelledby="hero-title">
        <KineticName name={profile.name} />
        <div className="hero__meta">
          <p>{homeContent.hero.title}</p>
          <a className="hero__work" href={`#${sectionIds.work}`}>
            {homeContent.hero.primaryAction}
            <span aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3v17m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section className="intro-section" aria-label={`About ${profile.name}`}>
        <ProfilePortrait
          asset={profile.portrait}
          name={profile.name}
          location={profile.location}
          placeholder={homeContent.hero.portraitPlaceholder}
        />
        <div className="intro-section__copy">
          <p className="hero__coordinates">{homeContent.hero.kicker}</p>
          <p className="hero__intro">
            I’m <strong>{profile.name}</strong>, {homeContent.hero.introduction}
          </p>
          <div className="current-section" aria-label={homeContent.hero.currentLabel}>
            <div className="current-section__inner">
              <p>{homeContent.hero.currentLabel}</p>
              <p>{homeContent.hero.current}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id={sectionIds.work} aria-labelledby="work-title">
        <Reveal>
          <SectionHeading
            id="work-title"
            index={homeContent.work.index}
            title={homeContent.work.title}
            note={homeContent.work.note}
          />
        </Reveal>
        <ProjectIndex
          previews={projects.map((project, index) => (
            <Link
              className="project-index__preview"
              key={project.slug}
              href={`/work/${project.slug}`}
            >
              <ProjectArtwork slug={project.slug} reuse />
              <span className="project-index__caption">
                <span>
                  {String(index + 1).padStart(2, "0")} / {project.title}
                </span>
                <span>
                  Read case study <span aria-hidden="true">↗</span>
                </span>
              </span>
            </Link>
          ))}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </ProjectIndex>
      </section>

      <ProjectRange />

      <section className="experience-section" aria-labelledby="experience-title">
        <Reveal>
          <SectionHeading
            id="experience-title"
            index={homeContent.experience.heading.index}
            title={homeContent.experience.heading.title}
            note={homeContent.experience.heading.note}
          />
        </Reveal>
        <div className="experience-section__entries">
          {homeContent.experience.entries.map((entry) => (
            <article className="experience-entry" key={entry.role}>
              <div className="experience-entry__when">
                <p>{entry.period}</p>
                <p>{entry.duration}</p>
              </div>
              <div className="experience-entry__role">
                <p>{entry.organization}</p>
                <h3>{entry.role}</h3>
                <p>{entry.summary}</p>
              </div>
              <ul>
                {entry.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="oss-feature" aria-labelledby="oss-feature-title">
        <header className="oss-feature__heading">
          <h2 id="oss-feature-title">{openSourceLink.label}</h2>
          <Link className="text-link" href={openSourceLink.href}>
            View all merged contributions <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <ol className="oss-feature__list" role="list">
          {featuredContributions.map(([repository, pull, title, summary]) => (
            <li key={`${repository}#${pull}`}>
              <ContributionTile>
                <p className="oss-feature__repository">
                  <svg
                    width="26"
                    height="28"
                    viewBox="0 0 26 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="5" cy="5" r="3.5" />
                    <circle cx="5" cy="23" r="3.5" />
                    <circle cx="21" cy="15" r="3.5" />
                    <path d="M5 8.5v11M5 9c0 6 6 6 12.5 6" />
                  </svg>
                  {repository}
                </p>
                <h3>{title}</h3>
                <p className="oss-feature__summary">{summary}</p>
                <a
                  className="text-link"
                  href={`https://github.com/${repository}/pull/${pull}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Merged PR #${pull} in ${repository}`}
                >
                  Merged PR #{pull} <span aria-hidden="true">↗</span>
                </a>
              </ContributionTile>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="approach-section"
        id={sectionIds.approach}
        aria-labelledby="approach-title"
      >
        <Reveal>
          <SectionHeading
            id="approach-title"
            index={homeContent.approach.heading.index}
            title={homeContent.approach.heading.title}
            note={homeContent.approach.heading.note}
          />
        </Reveal>
        <div className="approach-grid">
          {homeContent.approach.steps.map((step) => (
            <Reveal as="article" key={step.key} className={`approach-grid__step--${step.key}`}>
              <div className="approach-grid__figure">
                <p className="approach-grid__number">{step.key}</p>
                <ApproachDiagram step={step.key} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
          <Reveal as="article" className="approach-grid__statement">
            <p className="kicker">{homeContent.approach.boundaryLabel}</p>
            <blockquote>{homeContent.approach.boundary}</blockquote>
          </Reveal>
        </div>
      </section>

      <section className="about-section" id={sectionIds.about} aria-labelledby="about-title">
        <Reveal>
          <SectionHeading
            id="about-title"
            index={homeContent.about.heading.index}
            title={homeContent.about.heading.title}
            note={homeContent.about.heading.note}
          />
        </Reveal>
        <div className="about-grid">
          <div className="about-grid__lead">
            {homeContent.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl>
            <div>
              <dt>Education</dt>
              <dd>{profile.degree}</dd>
            </div>
            <div>
              <dt>Graduation</dt>
              <dd>{profile.graduation}</dd>
            </div>
            <div>
              <dt>CGPA</dt>
              <dd>{profile.cgpa}</dd>
            </div>
            <div>
              <dt>Strong coursework</dt>
              <dd>{homeContent.about.strongCoursework}</dd>
            </div>
          </dl>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
