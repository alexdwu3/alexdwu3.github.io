"use client";

import { useState } from "react";
import { monthlyRuns, runZones, weeks } from "@/lib/activity-data";
import { GROUP_COLOR, GROUP_NAME, GROUPS, type Group } from "@/lib/workout-format";

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1 rounded-full border border-line bg-canvas p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-10 rounded-full px-3 text-sm transition-colors duration-200 ${
              active ? "bg-panel-2 text-ink" : "text-meta hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function WeeklyHoursChart() {
  const [filter, setFilter] = useState<"all" | Group>("all");
  const max = Math.max(
    1,
    ...weeks.map((week) => (filter === "all" ? week.total : week.hours[filter])),
  );
  const ceiling = Math.max(2, Math.ceil(max));
  const width = weeks.length * 16;
  const height = 180;
  const groups = filter === "all" ? GROUPS : [filter];

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Weekly hours filter"
        value={filter}
        onChange={setFilter}
        options={[
          { value: "all", label: "All" },
          { value: "run", label: "Run" },
          { value: "bike", label: "Bike" },
          { value: "swim", label: "Swim" },
          { value: "lift", label: "Strength" },
          { value: "other", label: "Other" },
        ]}
      />
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width + 84} ${height + 28}`}
          className="h-auto min-w-[760px]"
          role="img"
          aria-label="Weekly hours by activity type. Weeks start on Monday."
        >
          {[0, 0.5, 1].map((tick) => {
            const y = 12 + (1 - tick) * (height - 16);
            const value = Math.round(ceiling * tick);
            return (
              <g key={tick}>
                <line x1={32} x2={width + 32} y1={y} y2={y} stroke="#313643" />
                <text x={0} y={y + 4} fill="#b7b2a6" fontSize="11">
                  {value}h
                </text>
              </g>
            );
          })}
          {weeks.map((week, index) => {
            let y = 12 + (height - 16);
            const x = 36 + index * 16;
            return (
              <g key={week.start}>
                {groups.map((group) => {
                  const value = week.hours[group];
                  const bar = (value / ceiling) * (height - 16);
                  y -= bar;
                  return bar > 0 ? (
                    <rect key={group} x={x} y={y} width={10} height={bar} fill={GROUP_COLOR[group]}>
                      <title>{`${week.start}: ${GROUP_NAME[group]} ${value.toFixed(1)} h`}</title>
                    </rect>
                  ) : null;
                })}
                {week.label ? (
                  <text x={x} y={height + 22} fill="#b7b2a6" fontSize="11">
                    {week.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {(filter === "all" ? GROUPS : [filter]).map((group) => (
          <li key={group} className="inline-flex items-center gap-2 text-sm text-muted">
            <span className="h-3 w-3 rounded-sm" style={{ background: GROUP_COLOR[group] }} />
            {GROUP_NAME[group]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MonthlyMilesChart({ emphasizeSeptember = true }: { emphasizeSeptember?: boolean }) {
  const max = Math.max(...monthlyRuns.map((month) => month.miles), 1);

  return (
    <div role="img" aria-label="Run miles by month in 2026">
      <div className="grid grid-cols-12 items-end gap-1">
        {monthlyRuns.map((month) => {
          const emphasis = emphasizeSeptember && month.label.startsWith("Sep");
          const height = month.miles === 0 ? 2 : Math.max(8, (month.miles / max) * 128);
          return (
            <div key={month.label} className="flex min-w-0 flex-col items-center justify-end gap-1">
              <span className="hidden text-[10px] text-ink tabular-nums sm:inline sm:text-xs">{month.milesLabel}</span>
              <div
                className="w-full max-w-8 rounded-sm"
                style={{ height, background: emphasis ? "#ff5d3a" : "#5b93ff" }}
                title={`${month.label}: ${month.milesLabel} miles, ${month.runs} runs`}
              />
              <span className="text-[10px] whitespace-nowrap text-meta sm:text-xs">{month.label.slice(0, 3)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ZoneBars() {
  const max = Math.max(...runZones.map((zone) => zone.runs), 1);
  return (
    <ul className="flex flex-col gap-3">
      {runZones.map((zone) => (
        <li key={zone.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-ink">{zone.label}</span>
            <span className="font-mono text-[11px] text-meta tabular-nums">
              {zone.runs} {zone.runs === 1 ? "run" : "runs"} · {zone.milesLabel} mi
            </span>
          </div>
          <div className="mt-1 h-2.5 rounded-full bg-panel-2">
            <div
              className="h-2.5 rounded-full bg-low"
              style={{ width: `${Math.max(zone.runs === 0 ? 0 : 4, (zone.runs / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ColumnChart({
  points,
  ariaLabel,
  color = "#c084fc",
}: {
  points: { label: string; value: number }[];
  ariaLabel: string;
  color?: string;
}) {
  const max = Math.max(...points.map((point) => point.value), 1);
  const width = Math.max(320, points.length * 18);
  const height = 160;
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height + 28}`} className="h-auto min-w-full" role="img" aria-label={ariaLabel}>
        {points.map((point, index) => {
          const slot = width / points.length;
          const bar = (point.value / max) * (height - 16);
          const x = index * slot + slot * 0.25;
          const barWidth = Math.max(4, slot * 0.5);
          return (
            <g key={`${point.label}-${index}`}>
              <rect x={x} y={height - bar} width={barWidth} height={bar} fill={color} rx={1}>
                <title>{`${point.label || "Week"}: ${point.value}`}</title>
              </rect>
              {point.label ? (
                <text x={x} y={height + 16} fill="#b7b2a6" fontSize="11">
                  {point.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
