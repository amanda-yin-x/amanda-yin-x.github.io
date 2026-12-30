"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { experiences, type ExperienceCategory } from "@/lib/data";

const filters = { all: "All", swe: "Engineering", research: "Research", teaching: "Teaching and mentorship" };
const pageSize = 5;
const chronology = [...experiences].sort((a,b) => Number(String(b.order).padEnd(8,"0")) - Number(String(a.order).padEnd(8,"0")));

export function Chronology() {
  const [filter, setFilter] = useState<ExperienceCategory>("all");
  const [limit, setLimit] = useState(pageSize);
  const matches = chronology.filter(job => filter === "all" || job.categories.includes(filter));
  const visible = matches.slice(0, limit);
  const nextCount = Math.min(pageSize, matches.length - visible.length);

  useEffect(() => {
    // A permalink can point into a later batch or a different category.
    function reveal() {
      const id = location.hash.slice(1);
      const index = chronology.findIndex(job => job.id === id);
      if (index < 0) return;
      setFilter("all");
      setLimit((Math.floor(index / pageSize) + 1) * pageSize);
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        requestAnimationFrame(() => target.scrollIntoView());
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  function showMore() {
    const firstNew = matches[visible.length];
    setLimit(limit + pageSize);
    requestAnimationFrame(() => {
      const summary = document.getElementById(firstNew.id)?.querySelector("summary");
      summary?.focus({ preventScroll: true });
      summary?.scrollIntoView({ block: "nearest" });
    });
  }

  return <>
    <div className="filters" role="group" aria-label="Filter experience">
      {(Object.keys(filters) as ExperienceCategory[]).map(value =>
        <button key={value} type="button" aria-pressed={value === filter}
          onClick={() => { setFilter(value); setLimit(pageSize); }}>
          {filters[value]}
        </button>
      )}
    </div>
    <div className="timeline" id="experience-list">
      {chronology.map(job => (
        <details id={job.id} key={job.id} hidden={!visible.includes(job)}>
          <summary>
            <small>{job.timeframe}</small>
            <strong>{job.company}</strong>
            {job.title}
          </summary>
          {job.team && <p>{job.team}{job.supervisor && (
            <> · Supervised by <a href={job.supervisor.href}>{job.supervisor.name}</a></>
          )}</p>}
          {job.location && <p className="quiet">{job.location}</p>}
          <ul>{job.highlights.map(text => <li key={text}>{text}</li>)}</ul>
          <p className="quiet">{job.tags.join(", ")}</p>
          {job.awardHref && <p><a href={job.awardHref}>ICAART 2026 awards</a></p>}
          {job.detailHref && <p><Link href={job.detailHref}>Read my work term notes</Link></p>}
          {job.actionHref && <p><a href={job.actionHref}>{job.actionLabel}</a></p>}
        </details>
      ))}
    </div>
    <span className="sr-only" role="status">{visible.length} of {matches.length} entries shown</span>
    {nextCount > 0 && (
      <button className="show-more" type="button" aria-controls="experience-list" onClick={showMore}>
        <Plus size={17} strokeWidth={1.5} aria-hidden />
        Show {nextCount} more
      </button>
    )}
  </>;
}
