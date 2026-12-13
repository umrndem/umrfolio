"use client";

import { useActiveSection } from "@/systems/use-active-section";

type CaseStudyNavProps = {
  links: readonly { label: string; href: string }[];
};

export function CaseStudyNav({ links }: CaseStudyNavProps) {
  const current = useActiveSection(links, 0.18);

  return (
    <nav aria-label="Case study sections">
      <p className="kicker">On this page</p>
      <ol>
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href} aria-current={current === href ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
