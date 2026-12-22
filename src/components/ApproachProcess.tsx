"use client";

import { useCallback, useRef } from "react";
import { ApproachDiagram } from "@/components/ApproachDiagram";
import { NavigationGlyph } from "@/components/NavigationGlyph";
import { homeContent } from "@/content/home";
import { sectionIds } from "@/content/navigation";
import { useActiveSection } from "@/systems/use-active-section";

const { heading, steps } = homeContent.approach;
const links = steps.map(({ key }) => ({ href: `#build-${key}` }));

export function ApproachProcess() {
  const guide = useRef<HTMLDivElement>(null);
  const readingLine = useCallback((viewport: number) => {
    const panel = guide.current;
    const frame = panel?.parentElement;
    if (!panel || !frame || getComputedStyle(frame).position !== "sticky") return viewport * 0.4;
    // In the stacked layout the diagram masks the top half of the steps.
    const covered = panel.offsetHeight < frame.offsetHeight ? panel.offsetHeight : 0;
    return (frame.offsetHeight + covered) / 2;
  }, []);
  const current = useActiveSection(links, readingLine);
  const index = Math.max(0, links.findIndex(({ href }) => href === current));

  return (
    <section className="approach-section" id={sectionIds.approach} aria-labelledby="approach-title">
      <div className="process-pin">
        <div className="process-guide" ref={guide} data-reading={current ? true : undefined}>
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
      </div>

      <ol className="process-copy" role="list">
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
    </section>
  );
}
