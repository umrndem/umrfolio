import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { openSourceMentorAcknowledgement } from "@/content/acknowledgements";
import { openSourceLink } from "@/content/navigation";
import { contributions, openSourcePage } from "@/content/open-source";

export const metadata: Metadata = {
  title: openSourceLink.label,
  description: openSourcePage.description,
  alternates: { canonical: openSourceLink.href },
  openGraph: {
    title: openSourceLink.label,
    description: openSourcePage.description,
    url: openSourceLink.href,
  },
};

export default function OpenSourcePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="oss">
        <header className="oss__hero">
          <h1>Open source<br />contributions</h1>
          <p>Upstream work across data systems, numerical computing, visualization, and developer tools.</p>
        </header>

        <aside className="oss__acknowledgement" aria-labelledby="open-source-mentor">
          <div>
            <h2 id="open-source-mentor">
              {openSourceMentorAcknowledgement.publicDisplayName}
            </h2>
            <p className="oss__mentor-context">
              {openSourceMentorAcknowledgement.relationshipLabel}
            </p>
          </div>
          <p className="oss__mentor-copy">
            {openSourceMentorAcknowledgement.acknowledgement}
          </p>
        </aside>

        <ol className="oss__list" role="list">
          {contributions.map(([repository, pull, title, summary]) => (
            <li className="oss__entry" key={`${repository}#${pull}`}>
              <article>
                <p className="oss__repository">{repository}</p>
                <h2>
                  <a
                    href={`https://github.com/${repository}/pull/${pull}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {title} <span aria-hidden="true">↗</span>
                  </a>
                </h2>
                <p className="oss__summary">{summary}</p>
                <p className="oss__status">
                  Merged <span aria-hidden="true">·</span> PR #{pull}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
      <SiteFooter />
    </main>
  );
}
