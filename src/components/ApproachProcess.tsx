"use client";

import { ApproachDiagram } from "@/components/ApproachDiagram";
import { NavigationGlyph } from "@/components/NavigationGlyph";
import { homeContent } from "@/content/home";
import { sectionIds } from "@/content/navigation";
import { useActiveSection } from "@/systems/use-active-section";

const { heading, steps, boundary } = homeContent.approach;
const links = steps.map(({ key }) => ({ href: `#build-${key}` }));

export function ApproachProcess() {
  const current = useActiveSection(links, 0.22);
  const index = Math.max(0, links.findIndex(({ href }) => href === current));

  return (
    <section className="approach-section" id={sectionIds.approach} aria-labelledby="approach-title">
      <div className="process-guide">
        <h2 id="approach-title">
          {heading.title}
          <NavigationGlyph className="process-guide__mark" id={sectionIds.approach} />
        </h2>
        <nav className="process-ring" aria-label="Building steps">
          <svg className="process-ring__track" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="42" />
            <circle
              cx="50"
              cy="50"
              r="42"
              pathLength={steps.length}
              strokeDasharray={steps.length}
              strokeDashoffset={steps.length - index - 1}
              transform="rotate(150 50 50)"
            />
          </svg>
          <ApproachDiagram step={steps[index].key} illustration />
          {steps.map((step, i) => (
            <a
              key={step.key}
              href={links[i].href}
              aria-label={step.title}
              aria-current={i === index ? "step" : undefined}
              data-stage={step.key}
            >
              <ApproachDiagram step={step.key} />
            </a>
          ))}
        </nav>
      </div>

      <div className="process-copy">
        <ol role="list">
          {steps.map((step, i) => (
            <li
              key={step.key}
              id={links[i].href.slice(1)}
              data-stage={step.key}
              data-active={index === i || undefined}
            >
              <ApproachDiagram step={step.key} />
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="process-copy__statement">{boundary}</p>
      </div>
    </section>
  );
}
