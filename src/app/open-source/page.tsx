import type { Metadata } from "next";
import { ContributionList } from "@/components/ContributionList";
import { SiteFooter } from "@/components/SiteFooter";
import { openSourceMentorAcknowledgement } from "@/content/acknowledgements";
import { openSourceLink } from "@/content/navigation";
import { openSourcePage } from "@/content/open-source";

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
          <h1>
            {openSourceLink.label}
            <br />
            <span>contributions</span>
          </h1>
          <p>
            Upstream work across data systems, numerical computing, visualization, and developer
            tools.
          </p>
        </header>

        <aside className="oss__acknowledgement" aria-labelledby="open-source-mentor">
          <div>
            <h2 id="open-source-mentor">{openSourceMentorAcknowledgement.publicDisplayName}</h2>
            <p className="oss__mentor-context">
              {openSourceMentorAcknowledgement.relationshipLabel}
            </p>
          </div>
          <p className="oss__mentor-copy">{openSourceMentorAcknowledgement.acknowledgement}</p>
        </aside>

        <ContributionList />
      </div>
      <SiteFooter />
    </main>
  );
}
