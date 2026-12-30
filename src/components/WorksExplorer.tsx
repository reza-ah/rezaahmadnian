"use client";

import { useMemo, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import { tagLabel, workTags } from "@/lib/tags";
import type { Locale, Work } from "@/lib/types";

import WorksGrid from "./WorksGrid";

/** All-works page: tag filter chips with counts + the works grid. */
export default function WorksExplorer({
  locale,
  works,
  dict,
}: {
  locale: Locale;
  works: Work[];
  dict: Dictionary;
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const work of works) {
      for (const tag of work.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }
    return map;
  }, [works]);

  const visibleTags = workTags.filter((tag) => (counts.get(tag.value) ?? 0) > 0);
  const filtered =
    activeTag === null
      ? works
      : works.filter((work) => work.tags.includes(activeTag));

  const showFilters = works.length > 2 && visibleTags.length > 1;

  return (
    <>
      {showFilters && (
      <div className="filter-chips" role="group" aria-label={dict.filterBy}>
        <button
          type="button"
          className={`chip${activeTag === null ? " is-active" : ""}`}
          aria-pressed={activeTag === null}
          onClick={() => setActiveTag(null)}
        >
          {dict.all}
          <span className="chip-count">{works.length}</span>
        </button>
        {visibleTags.map((tag) => (
          <button
            key={tag.value}
            type="button"
            className={`chip${activeTag === tag.value ? " is-active" : ""}`}
            aria-pressed={activeTag === tag.value}
            onClick={() =>
              setActiveTag(activeTag === tag.value ? null : tag.value)
            }
          >
            {tagLabel(tag.value, locale)}
            <span className="chip-count">{counts.get(tag.value)}</span>
          </button>
        ))}
      </div>
      )}

      {filtered.length > 0 ? (
        <WorksGrid
          key={activeTag ?? "all"}
          locale={locale}
          works={filtered}
          dict={dict}
        />
      ) : (
        <p className="empty-note">{dict.noWorks}</p>
      )}
    </>
  );
}
