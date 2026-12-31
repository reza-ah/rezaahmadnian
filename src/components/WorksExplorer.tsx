"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import { tagGroupOf, tagGroups, tagLabel, workTags } from "@/lib/tags";
import type { Locale, Work } from "@/lib/types";

import { SectionHead } from "./Sections";
import { localeNumber } from "./BidiText";
import WorksGrid from "./WorksGrid";

/**
 * All-works page: grouped multi-select filters + the works grid.
 * Picks combine across groups (AND) and widen within a group (OR),
 * so «زنانه + انگشتر» works. State lives in ?tag=ring,womens so a
 * filtered view is shareable and Back restores it.
 */
export default function WorksExplorer({
  locale,
  works,
  dict,
  initialTags = [],
}: {
  locale: Locale;
  works: Work[];
  dict: Dictionary;
  /** Filter tags from the URL (?tag=ring,womens), parsed on the server
   * so the heading and grid are in the initial HTML. */
  initialTags?: string[];
}) {
  const pathname = usePathname();
  const [active, setActiveState] = useState<Set<string>>(() => {
    const known = new Set(workTags.map((tag) => tag.value));
    return new Set(initialTags.filter((value) => known.has(value)));
  });

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const work of works) {
      for (const tag of work.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }
    return map;
  }, [works]);

  const filtered = useMemo(() => {
    if (active.size === 0) return works;
    const byGroup = new Map<string, string[]>();
    for (const value of active) {
      const group = tagGroupOf(value);
      byGroup.set(group, [...(byGroup.get(group) ?? []), value]);
    }
    return works.filter((work) =>
      [...byGroup.values()].every((values) =>
        values.some((value) => work.tags.includes(value)),
      ),
    );
  }, [works, active]);

  const setActive = useCallback(
    (next: Set<string>) => {
      setActiveState(next);
      // Write the URL directly so EVERY group (category/material/
      // audience) is reflected immediately and shareably, without a
      // server round-trip that could drop a fast second pick.
      const query =
        next.size === 0 ? "" : `?tag=${[...next].join(",")}`;
      try {
        window.history.replaceState(null, "", `${pathname}${query}`);
      } catch {}
    },
    [pathname],
  );

  const toggle = (value: string) => {
    const next = new Set(active);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setActive(next);
  };

  const groupLabel: Record<string, string> = {
    category: dict.filterCategory,
    material: dict.filterMaterial,
    audience: dict.filterAudience,
  };

  const showFilters = works.length > 2;

  // Restore list scroll when returning from a work detail page.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("reza-works-restore") !== locale) return;
      sessionStorage.removeItem("reza-works-restore");
      const y = Number(sessionStorage.getItem(`reza-works-scroll:${locale}`));
      if (y > 0) {
        const t = setTimeout(() => window.scrollTo(0, y), 60);
        return () => clearTimeout(t);
      }
    } catch {}
  }, [locale]);

  return (
    <>
      <SectionHead
        title={active.size > 0 ? dict.results : dict.allWorks}
        eyebrow={dict.eyebrowWorks}
        count={filtered.length}
        countLabel={dict.worksCount}
        locale={locale}
        as="h1"
      />

      {showFilters && (
        <div className="filter-groups" role="group" aria-label={dict.filterBy}>
          {tagGroups.map((group) => {
            const tags = group.values.filter(
              (value) => (counts.get(value) ?? 0) > 0,
            );
            if (tags.length === 0) return null;
            return (
              <div key={group.key} className="filter-group">
                <span className="filter-group-label">
                  {groupLabel[group.key]}
                </span>
                <div className="filter-chips">
                  {tags.map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={`chip${active.has(value) ? " is-active" : ""}`}
                      aria-pressed={active.has(value)}
                      onClick={() => toggle(value)}
                    >
                      {tagLabel(value, locale)}
                      <span className="chip-count">{localeNumber(counts.get(value) ?? 0, locale)}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          {active.size > 0 && filtered.length > 0 && (
            <button
              type="button"
              className="chip chip-clear"
              onClick={() => setActive(new Set())}
            >
              {dict.clearFilters} ✕
            </button>
          )}
        </div>
      )}

      {filtered.length > 0 ? (
        <WorksGrid
          key={[...active].sort().join(",") || "all"}
          locale={locale}
          works={filtered}
          dict={dict}
        />
      ) : (
        <div className="empty-state">
          <p className="empty-note">{dict.noWorks}</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setActive(new Set())}
          >
            {dict.clearFilters} ✕
          </button>
        </div>
      )}
    </>
  );
}
