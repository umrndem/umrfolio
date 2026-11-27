import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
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
          <div>
            <p>Upstream work across data systems, numerical computing, visualization, and developer tools.</p>
            <a className="text-link" href={openSourcePage.githubUrl}>
              All public pull requests <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <section aria-labelledby="contributions-title">
          <div className="oss__list-heading">
            <h2 id="contributions-title">Selected contributions</h2>
            <p>{contributions.length} pull requests · Status as of {openSourcePage.statusDate}</p>
          </div>
          <ol className="oss__list" role="list">
            {contributions.map(([repository, pull, status, title, summary]) => (
              <li className="oss__entry" key={`${repository}#${pull}`}>
                <article>
                  <p className="oss__repository">{repository}</p>
                  <h3>
                    <a href={`https://github.com/${repository}/pull/${pull}`}>
                      {title} <span aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  {summary && <p className="oss__summary">{summary}</p>}
                  <p className="oss__status" data-status={status}>
                    {status} <span aria-hidden="true">·</span> PR #{pull}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
