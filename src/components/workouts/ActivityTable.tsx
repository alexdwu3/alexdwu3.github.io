"use client";

import { useState } from "react";
import { activities } from "@/lib/activity-data";
import {
  CATS,
  CAT_NAME,
  type Cat,
  formatClock,
  formatDistance,
  formatDuration,
  formatFullDate,
  formatOneDecimal,
} from "@/lib/workout-format";

type SortKey = "newest" | "oldest" | "longest" | "shortest";

const PAGE_SIZE = 12;

export function ActivityTable({ links = {} }: { links?: Record<string, string> }) {
  const [type, setType] = useState<"all" | Cat>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [page, setPage] = useState(0);
  const [filterKey, setFilterKey] = useState("");
  const nextKey = `${type}|${query}|${sort}`;
  if (filterKey !== nextKey) {
    setFilterKey(nextKey);
    setPage(0);
  }

  const needle = query.trim().toLowerCase();
  const filtered = activities
    .map((activity, index) => ({ activity, index }))
    .filter(({ activity }) => {
      if (type !== "all" && activity.cat !== type) return false;
      if (!needle) return true;
      return activity.name.toLowerCase().includes(needle) || CAT_NAME[activity.cat].toLowerCase().includes(needle);
    });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "longest") return b.activity.secs - a.activity.secs || a.index - b.index;
    if (sort === "shortest") return a.activity.secs - b.activity.secs || a.index - b.index;
    if (sort === "oldest") return a.index - b.index;
    return b.index - a.index;
  });

  const totalSecs = sorted.reduce((sum, row) => sum + row.activity.secs, 0);
  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const visible = sorted.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm text-muted">
          Type
          <select
            value={type}
            onChange={(event) => setType(event.target.value as "all" | Cat)}
            className="min-h-11 rounded-xl border border-line bg-canvas px-3 text-ink"
          >
            <option value="all">All types</option>
            {CATS.map((cat) => (
              <option key={cat} value={cat}>
                {CAT_NAME[cat]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="min-h-11 rounded-xl border border-line bg-canvas px-3 text-ink"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="longest">Longest first</option>
            <option value="shortest">Shortest first</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted">
          Search
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Activity name"
            className="min-h-11 rounded-xl border border-line bg-canvas px-3 text-ink placeholder:text-meta"
          />
        </label>
      </div>
      <p className="font-mono text-[12px] tracking-[0.08em] text-meta uppercase">
        {sorted.length} {sorted.length === 1 ? "activity" : "activities"} · {formatOneDecimal(totalSecs / 3600)} h
      </p>
      {sorted.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line px-4 py-8 text-muted">No activities match that filter.</p>
      ) : (
        <>
          <ul className="flex flex-col gap-3 md:hidden">
            {visible.map(({ activity }) => {
              const url = links[activity.id];
              return (
                <li key={activity.id} className="rounded-2xl border border-line bg-canvas px-4 py-3">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
                    {formatFullDate(activity.date)} · {formatClock(activity.time)}
                  </p>
                  <p className="mt-1 text-ink">
                    {url ? (
                      <a href={url} className="text-low underline decoration-line underline-offset-4" target="_blank" rel="noreferrer">
                        {activity.name}
                      </a>
                    ) : (
                      activity.name
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {CAT_NAME[activity.cat]} · {formatDuration(activity.secs)}
                    {activity.dist !== null ? ` · ${formatDistance(activity.cat, activity.dist)}` : ""}
                    {activity.avg !== null ? ` · avg ${activity.avg}` : ""}
                    {activity.max !== null ? ` · max ${activity.max}` : ""}
                  </p>
                </li>
              );
            })}
          </ul>
          <div className="hidden overflow-x-auto rounded-2xl border border-line md:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-canvas font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
                <tr>
                  {["Date", "Start", "Type", "Name", "Duration", "Distance", "Avg HR", "Max HR"].map((column, index) => (
                    <th key={column} scope="col" className={`px-3 py-3 font-normal ${index > 3 ? "text-right" : ""}`}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map(({ activity }) => {
                  const url = links[activity.id];
                  return (
                    <tr key={activity.id} className="border-t border-line">
                      <td className="px-3 py-3 whitespace-nowrap text-ink">{formatFullDate(activity.date)}</td>
                      <td className="px-3 py-3 whitespace-nowrap text-muted tabular-nums">{formatClock(activity.time)}</td>
                      <td className="px-3 py-3 whitespace-nowrap text-muted">{CAT_NAME[activity.cat]}</td>
                      <td className="px-3 py-3 text-ink">
                        {url ? (
                          <a href={url} className="text-low underline decoration-line underline-offset-4" target="_blank" rel="noreferrer">
                            {activity.name}
                          </a>
                        ) : (
                          activity.name
                        )}
                      </td>
                      <td className="px-3 py-3 text-right text-muted tabular-nums">{formatDuration(activity.secs)}</td>
                      <td className="px-3 py-3 text-right text-muted tabular-nums">{formatDistance(activity.cat, activity.dist)}</td>
                      <td className="px-3 py-3 text-right text-muted tabular-nums">{activity.avg ?? "—"}</td>
                      <td className="px-3 py-3 text-right text-muted tabular-nums">{activity.max ?? "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-meta">
              Page {safePage + 1} of {pages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage(Math.max(0, safePage - 1))}
                disabled={safePage === 0}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-ink hover:bg-panel-2 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage(Math.min(pages - 1, safePage + 1))}
                disabled={safePage >= pages - 1}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-ink hover:bg-panel-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
