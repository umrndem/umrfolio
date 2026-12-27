"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project, RangePoint } from "@/content/types";
import { LinkArrow } from "./LinkArrow";

type RangeMatrixProps = {
  topics: readonly RangePoint[];
  rows: readonly Pick<Project, "slug" | "title" | "range">[];
};

export function RangeMatrix({ topics, rows }: RangeMatrixProps) {
  const [selected, setSelected] = useState<RangePoint | null>(null);
  const matches = selected && rows.filter(({ range }) => range.includes(selected)).length;

  return (
    <table className="range-table">
      <caption className="sr-only">Technical areas covered by each project</caption>
      <thead>
        <tr>
          <th scope="col" aria-label="Project">
            Projects
            <span className="range-table__count" aria-hidden="true">
              {selected && ` (${matches} of ${rows.length})`}
            </span>
            <span role="status" className="sr-only">
              {selected
                ? `${matches} of ${rows.length} projects cover ${selected}.`
                : "All projects shown."}
            </span>
          </th>
          {topics.map((point) => (
            <th scope="col" key={point}>
              <noscript><span>{point}</span></noscript>
              <button
                type="button"
                aria-pressed={selected === point}
                onClick={() => setSelected(selected === point ? null : point)}
              >
                <span>{point}</span>
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ slug, title, range }) => (
          <tr
            key={slug}
            data-project={slug}
            data-match={selected ? range.includes(selected) : undefined}
          >
            <th scope="row">
              <Link href={`/work/${slug}`}>
                {title} <LinkArrow />
              </Link>
            </th>
            {topics.map((point) => (
              <td
                key={point}
                data-covered={range.includes(point)}
                data-selected={selected === point || undefined}
              >
                <span className="sr-only">{range.includes(point) ? "Covered" : "—"}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
