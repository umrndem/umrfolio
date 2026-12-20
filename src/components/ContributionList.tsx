"use client";

import { useRef, useState } from "react";
import { LinkArrow } from "@/components/LinkArrow";
import { contributions } from "@/content/open-source";

export function ContributionList() {
  const filter = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const matches = contributions.filter(([repository, pull, title, summary]) =>
    `${repository} #${pull} ${title} ${summary}`.toLowerCase().includes(query),
  );

  return (
    <>
      <div className="oss__filter" role="search">
        <label>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7.5" />
            <path d="m16 16 6 6" />
          </svg>
          <span className="sr-only">Filter contributions</span>
          <input
            ref={filter}
            type="search"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.nativeEvent.isComposing &&
                window.matchMedia("(pointer: coarse)").matches
              ) {
                event.currentTarget.blur();
              }
            }}
            placeholder="Search repositories, titles or PRs"
            aria-controls="contributions"
          />
        </label>
        <p role="status">
          {matches.length} of {contributions.length} PRs
        </p>
      </div>
      <ol className="oss__list" id="contributions" role="list">
        {matches.map(([repository, pull, title, summary]) => (
          <li className="oss__entry" key={`${repository}#${pull}`}>
            <article>
              <p className="oss__repository">{repository}</p>
              <h2>
                <a
                  href={`https://github.com/${repository}/pull/${pull}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title} <LinkArrow />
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
      {matches.length === 0 && (
        <div className="oss__empty">
          <p>No contributions match your search.</p>
          <button
            className="button-link"
            type="button"
            onClick={() => {
              setSearch("");
              filter.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
