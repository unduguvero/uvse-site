"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Capability = { id: string; slug: string; family: string; summary: string; scope: { id: string; label: string }[] };

export function CapabilityBrowser({ items }: { items: Capability[] }) {
  const families = [...new Set(items.map((item) => item.family))];
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState("all");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return items.filter((item) => {
      const matchesFamily = family === "all" || item.family === family;
      const matchesText = !normalized || `${item.family} ${item.summary} ${item.scope.map((entry) => entry.label).join(" ")}`.toLocaleLowerCase().includes(normalized);
      return matchesFamily && matchesText;
    });
  }, [family, items, query]);

  function clearFilters() {
    setQuery("");
    setFamily("all");
  }

  return (
    <div className="catalog-browser">
      <div className="catalog-controls" role="search">
        <label className="search-field">
          <span>Search capabilities</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Try savings, membership or approvals" />
        </label>
        <label className="select-field">
          <span>Capability family</span>
          <select value={family} onChange={(event) => setFamily(event.target.value)}>
            <option value="all">All families</option>
            {families.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <button className="text-button catalog-clear" type="button" onClick={clearFilters} disabled={!query && family === "all"}>Clear filters</button>
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "capability family" : "capability families"}</p>
      {filtered.length ? (
        <div className="capability-list">
          {filtered.map((item, index) => {
            const normalized = query.trim().toLocaleLowerCase();
            const matchingScope = normalized ? item.scope.find((entry) => entry.label.toLocaleLowerCase().includes(normalized)) : undefined;
            const href = `/capabilities/${item.slug}${matchingScope ? `#${matchingScope.id}` : ""}`;
            return (
            <Link className="capability-row" href={href} key={item.id}>
              <span className="capability-row__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="capability-row__body"><strong>{item.family}</strong><span>{matchingScope ? `${item.summary} Matching item: ${matchingScope.label}` : item.summary}</span></span>
              <span className="capability-row__arrow" aria-hidden="true">↗</span>
            </Link>
          );})}
        </div>
      ) : <div className="empty-state"><strong>No families match that search.</strong><span>Try a different phrase or clear the filters.</span><button className="text-button" type="button" onClick={clearFilters}>Show all capability families</button></div>}
    </div>
  );
}
