"use client";

import { useMemo, useState } from "react";
import { activities } from "@/lib/activity-data";
import {
  CAT_NAME,
  DATA_END,
  DATA_START,
  GROUP_COLOR,
  GROUP_NAME,
  GROUPS,
  LEVEL_NAME,
  LEVEL_OPACITY,
  MONTHS,
  type Group,
  formatClock,
  formatDistance,
  formatDuration,
  formatLongDate,
  groupOf,
  isoFromUtc,
  levelOf,
  utc,
} from "@/lib/workout-format";

const DAY = 86400000;
const WEEKS = 53;
const CELL = 15;
const GAP = 3;

function withAlpha(hex: string, alpha: number) {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function YearCalendar() {
  const [selected, setSelected] = useState<string | null>(null);
  const byDay = useMemo(() => {
    const map = new Map<string, typeof activities>();
    for (const activity of activities) {
      const list = map.get(activity.date) ?? [];
      list.push(activity);
      map.set(activity.date, list);
    }
    return map;
  }, []);

  const start = utc("2025-12-29");
  const yearStart = utc(DATA_START);
  const dataEnd = utc(DATA_END);
  const columns = Array.from({ length: WEEKS }, (_, week) =>
    Array.from({ length: 7 }, (_, row) => {
      const ms = start + (week * 7 + row) * DAY;
      return { ms, date: isoFromUtc(ms) };
    }),
  );

  const monthLabels: { week: number; label: string }[] = [];
  columns.forEach((column, week) => {
    for (const cell of column) {
      if (cell.ms < yearStart || cell.ms > utc("2026-12-31")) continue;
      if (new Date(cell.ms).getUTCDate() === 1) {
        monthLabels.push({ week, label: MONTHS[new Date(cell.ms).getUTCMonth()] });
      }
    }
  });

  const selectedList = selected ? byDay.get(selected) ?? [] : [];

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {GROUPS.map((group) => (
          <li key={group} className="inline-flex items-center gap-2 text-sm text-muted">
            <span className="h-3 w-3 rounded-sm" style={{ background: GROUP_COLOR[group] }} />
            {GROUP_NAME[group]}
          </li>
        ))}
        <li className="inline-flex items-center gap-2 text-sm text-muted">
          <span className="h-3 w-3 rounded-sm bg-line" />
          No activity
        </li>
        <li className="inline-flex items-center gap-2 text-sm text-muted">
          <span className="h-3 w-3 rounded-sm border border-dashed border-meta" />
          After Dec 26
        </li>
      </ul>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xl text-sm leading-6 text-meta">
          Each square is a day, colored by the type with the most time and strengthened by the day&apos;s total.
        </p>
        <label className="flex flex-col gap-1 font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
          Jump to a day
          <input
            type="date"
            min={DATA_START}
            max={DATA_END}
            value={selected ?? ""}
            onChange={(event) => setSelected(event.target.value || null)}
            className="min-h-11 rounded-xl border border-line bg-canvas px-3 font-sans text-sm tracking-normal text-ink normal-case"
          />
        </label>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="w-max">
          <div className="relative mb-1 h-4" style={{ marginLeft: 36 }}>
            {monthLabels.map((item) => (
              <span
                key={item.label}
                className="absolute font-mono text-[11px] text-meta"
                style={{ left: item.week * (CELL + GAP) }}
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="grid shrink-0 font-mono text-[10px] leading-none text-meta" style={{ gap: GAP, width: 28 }}>
              {["Mon", "", "Wed", "", "Fri", "", ""].map((label, index) => (
                <span key={label || `dow-${index}`} className="flex items-center" style={{ height: CELL }}>
                  {label}
                </span>
              ))}
            </div>
            <div className="grid" style={{ gridTemplateColumns: `repeat(${WEEKS}, ${CELL}px)`, gap: GAP }}>
              {columns.map((column, week) => (
                <div key={week} className="grid" style={{ gap: GAP }}>
                  {column.map((cell) => {
                    const box = { width: CELL, height: CELL };
                    if (cell.ms < yearStart) return <span key={cell.date} style={box} />;
                    if (cell.ms > dataEnd) {
                      return (
                        <span
                          key={cell.date}
                          title={`${formatLongDate(cell.date)}: after the logged range`}
                          className="rounded-[2px] border border-dashed border-line"
                          style={box}
                        />
                      );
                    }
                    const list = byDay.get(cell.date) ?? [];
                    let background = "#313643";
                    if (list.length > 0) {
                      const totals: Record<Group, number> = { run: 0, bike: 0, swim: 0, lift: 0, other: 0 };
                      let seconds = 0;
                      for (const activity of list) {
                        totals[groupOf(activity.cat)] += activity.secs;
                        seconds += activity.secs;
                      }
                      let dominant: Group = "run";
                      for (const group of GROUPS) {
                        if (totals[group] > totals[dominant]) dominant = group;
                      }
                      background = withAlpha(GROUP_COLOR[dominant], LEVEL_OPACITY[levelOf(seconds / 3600)]);
                    }
                    const pressed = selected === cell.date;
                    return (
                      <button
                        key={cell.date}
                        type="button"
                        aria-pressed={pressed}
                        aria-label={`${formatLongDate(cell.date)}. ${
                          list.length === 0
                            ? "No activity recorded."
                            : `${list.length} ${list.length === 1 ? "activity" : "activities"}.`
                        }`}
                        onClick={() => setSelected(pressed ? null : cell.date)}
                        className={`rounded-[2px] ${pressed ? "ring-2 ring-ink" : ""}`}
                        style={{ ...box, background }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="text-sm text-meta sm:hidden">Scroll sideways for the rest of the year.</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        <li className="text-sm text-meta">Stronger color means a longer day.</li>
        {LEVEL_NAME.map((name, index) => (
          <li key={name} className="inline-flex items-center gap-2 text-sm text-muted">
            <span className="h-3 w-3 rounded-sm bg-muted" style={{ opacity: LEVEL_OPACITY[index] }} />
            {name}
          </li>
        ))}
      </ul>
      <div className="border-t border-line pt-4">
        {selected ? (
          <div>
            <h3 className="text-base font-medium text-ink">{formatLongDate(selected)}</h3>
            {selectedList.length === 0 ? (
              <p className="mt-2 text-muted">No activity recorded.</p>
            ) : (
              <ul className="mt-2 space-y-1">
                {selectedList.map((activity) => (
                  <li key={activity.id} className="text-sm leading-6 text-muted sm:text-base">
                    {activity.time ? `${formatClock(activity.time)} · ` : ""}
                    {CAT_NAME[activity.cat]} · {activity.name} · {formatDuration(activity.secs)}
                    {activity.dist !== null ? ` · ${formatDistance(activity.cat, activity.dist)}` : ""}
                    {activity.avg !== null ? ` · avg HR ${activity.avg}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="text-sm text-meta">Select a day to see what was logged.</p>
        )}
      </div>
    </div>
  );
}
