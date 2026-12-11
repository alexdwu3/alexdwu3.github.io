"use client";

import { useState } from "react";
import { yearStats } from "@/lib/activity-data";
import { ColumnChart } from "@/components/workouts/Charts";
import { bests, liftWeekCounts, lifts, setCounts, tops } from "@/lib/lift-data";
import { FAMILIES, FAMILY_NAME, type Family, monthlyLifts, tieDates, topSetLabel } from "@/lib/lift-model";
import { MONTHS, formatFullDate, formatOneDecimal, formatSet } from "@/lib/workout-format";

const FLAGS = [
  {
    date: "Mon, Aug 3",
    what: "Landmine squat and press 80 lb × 5",
    why: "The sets around it are 35 lb, then 45 lb × 5, 12, and 10, so 80 lb may be a typo.",
  },
  {
    date: "Fri, Feb 6",
    what: "Farmers walk 40 lb, then 10 lb, 10 yd each",
    why: "The second set drops to 10 lb. Feb 13 has 40 lb for both sets.",
  },
  {
    date: "Fri, Feb 13",
    what: "Weighted pull-up sets include 0 lb × 7",
    why: "Treated as bodyweight and kept out of the weighted top set (27.5 lb × 3 that day). Other 0 lb weighted pull-up sets are treated the same way.",
  },
  {
    date: "Mon, Jul 20",
    what: "Workout named 8888988899988",
    why: "The logged name looks mistyped.",
  },
  {
    date: "Mon, Jul 27",
    what: "Workout named 99999999",
    why: "The logged name looks mistyped.",
  },
  {
    date: "Dec 1–9",
    what: "No lifts",
    why: "No strength session is logged in December through Dec 9.",
  },
];

const SERIES_COLORS = ["#5b93ff", "#f0b429", "#3dce8a", "#ff5d3a", "#3dcec0", "#c084fc"];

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

function TopSetChart() {
  const [family, setFamily] = useState<Family>("deadlift");
  const rows = tops[family];
  const variants = [...new Set(rows.map((row) => row.variant))];
  const dates = [...new Set(rows.map((row) => row.date))].sort();
  const weightedMax = Math.max(0, ...rows.map((row) => row.weight));
  const ceiling = weightedMax === 0 ? 10 : Math.ceil((weightedMax * 1.15) / 10) * 10;
  const labelEvery = Math.max(1, Math.ceil(dates.length / 6));
  const width = Math.max(680, dates.length * 36 + 48);
  const height = 220;
  const left = 40;
  const plotWidth = width - left - 40;
  const plotHeight = height - 36;
  const xAt = (index: number) => left + (dates.length <= 1 ? plotWidth / 2 : (index / (dates.length - 1)) * plotWidth);
  const yAt = (weight: number) => 12 + (1 - weight / ceiling) * plotHeight;
  const bodyweight = rows.filter((row) => row.weight === 0).length;
  const unitNote =
    family === "pullup"
      ? "Added weight in lb. Bodyweight sessions sit at 0."
      : family === "bench"
        ? "Incline dumbbell is pounds per hand. Barbell and Smith are the logged total."
        : "Weight in lb.";

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Compound lift"
        value={family}
        onChange={setFamily}
        options={FAMILIES.map((item) => ({ value: item, label: FAMILY_NAME[item] }))}
      />
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto min-w-[640px]" role="img" aria-label={`Top sets for ${FAMILY_NAME[family]}`}>
          {[0, 0.5, 1].map((tick) => {
            const value = Math.round(ceiling * tick);
            const y = yAt(value);
            return (
              <g key={tick}>
                <line x1={left} x2={width - 8} y1={y} y2={y} stroke="#313643" />
                <text x={0} y={y + 4} fill="#b7b2a6" fontSize="11">
                  {value}
                </text>
              </g>
            );
          })}
          {variants.map((variant, seriesIndex) => {
            const values = dates.map((date) => {
              const match = rows.find((row) => row.date === date && row.variant === variant);
              return match ? match.weight : null;
            });
            const pieces: string[] = [];
            let piece = "";
            values.forEach((value, index) => {
              if (value === null) {
                if (piece) pieces.push(piece);
                piece = "";
                return;
              }
              const command = piece ? "L" : "M";
              piece += `${command}${xAt(index)},${yAt(value)} `;
            });
            if (piece) pieces.push(piece);
            const color = SERIES_COLORS[seriesIndex % SERIES_COLORS.length];
            return (
              <g key={variant}>
                {pieces.map((d) => (
                  <path key={d} d={d} fill="none" stroke={color} strokeWidth={2} />
                ))}
                {values.map((value, index) =>
                  value === null ? null : (
                    <circle key={`${variant}-${dates[index]}`} cx={xAt(index)} cy={yAt(value)} r={3.5} fill={color}>
                      <title>{`${formatFullDate(dates[index])}: ${variant} ${value} lb`}</title>
                    </circle>
                  ),
                )}
              </g>
            );
          })}
          {dates.map((date, index) =>
            index === 0 || index === dates.length - 1 || index % labelEvery === 0 ? (
              <text key={date} x={xAt(index)} y={height - 6} textAnchor="middle" fill="#b7b2a6" fontSize="11">
                {formatFullDate(date).replace(/^[A-Za-z]+, /, "")}
              </text>
            ) : null,
          )}
        </svg>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {variants.map((variant, index) => (
          <li key={variant} className="inline-flex items-center gap-2 text-sm text-muted">
            <span className="h-3 w-3 rounded-sm" style={{ background: SERIES_COLORS[index % SERIES_COLORS.length] }} />
            {variant}
          </li>
        ))}
      </ul>
      <p className="text-sm leading-6 text-muted">
        {unitNote}
        {bodyweight > 0 ? ` ${bodyweight} of ${rows.length} session entries here are bodyweight only.` : ""}
        {family === "bench" ? " Smith machine weight is what was logged. The bar’s own weight is unknown." : ""}
      </p>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
            <tr>
              {["Date", "Variant", "Top set"].map((column) => (
                <th key={column} scope="col" className="px-3 py-3 font-normal">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...rows]
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((row) => (
                <tr key={`${row.date}-${row.variant}`} className="border-t border-line">
                  <td className="px-3 py-3 whitespace-nowrap text-ink">{formatFullDate(row.date)}</td>
                  <td className="px-3 py-3 text-muted">{row.variant}</td>
                  <td className="px-3 py-3 text-ink tabular-nums">{topSetLabel(row)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function LiftingPanel({ links = {} }: { links?: Record<string, string> }) {
  const [view, setView] = useState<"month" | "week">("month");
  const monthly = monthlyLifts(lifts);
  const ordered = [...lifts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const dated = [...lifts].sort((a, b) => a.date.localeCompare(b.date));
  const first = dated[0];
  const last = dated[dated.length - 1];
  const decemberLifts = lifts.filter((session) => session.date.startsWith("2026-12")).length;

  return (
    <div className="flex flex-col gap-10">
      <p className="max-w-3xl text-base leading-7 text-muted">
        {setCounts.sessions} Hevy workouts logged from {first ? formatFullDate(first.date) : "the start of the year"} to{" "}
        {last ? formatFullDate(last.date) : "Dec 9"}: {setCounts.exercises} exercises and {setCounts.sets} sets (
        {setCounts.normal} normal, {setCounts.warmup} warm-up, {setCounts.failure} failure, {setCounts.drop} drop). A top
        set is the heaviest normal or failure set in that session. Warm-up and drop sets are left out.
      </p>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Lift sessions", value: String(setCounts.sessions) },
          { label: "Lifting hours", value: yearStats.liftHoursLabel },
          { label: "Sets", value: String(setCounts.sets), detail: `${setCounts.exercises} exercises` },
          {
            label: "December lifts",
            value: String(decemberLifts),
            detail: decemberLifts === 0 ? "None logged, Dec 1–9" : "Dec 1–9",
          },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-line bg-canvas px-4 py-4">
            <dt className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{item.label}</dt>
            <dd className="mt-2 text-2xl text-ink tabular-nums">{item.value}</dd>
            {"detail" in item && item.detail ? <dd className="mt-1 text-sm text-muted">{item.detail}</dd> : null}
          </div>
        ))}
      </dl>

      <div>
        <h3 className="text-xl tracking-tight text-ink">Sessions per month and per week</h3>
        <div className="mt-4">
          <Segmented
            label="Lift frequency"
            value={view}
            onChange={setView}
            options={[
              { value: "month", label: "Per month" },
              { value: "week", label: "Per week" },
            ]}
          />
        </div>
        <div className="mt-4">
          {view === "month" ? (
            <ColumnChart
              ariaLabel="Lift sessions per month"
              points={MONTHS.map((month, index) => ({ label: month, value: monthly.sessions[index] }))}
            />
          ) : (
            <ColumnChart
              ariaLabel="Lift sessions per week"
              points={liftWeekCounts.map((week) => ({ label: week.label, value: week.count }))}
            />
          )}
        </div>
        {view === "month" ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
                <tr>
                  {["Month", "Lift sessions", "Lifting hours"].map((column, index) => (
                    <th key={column} scope="col" className={`px-3 py-3 font-normal ${index > 0 ? "text-right" : ""}`}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MONTHS.map((month, index) => (
                  <tr key={month} className="border-t border-line">
                    <td className="px-3 py-3 text-ink">{index === 11 ? `${month} (1–9)` : month}</td>
                    <td className="px-3 py-3 text-right text-muted tabular-nums">{monthly.sessions[index]}</td>
                    <td className="px-3 py-3 text-right text-muted tabular-nums">{formatOneDecimal(monthly.hours[index])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      <div>
        <h3 className="text-xl tracking-tight text-ink">Top set over time</h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">Each point is that session’s heaviest working set for the variant.</p>
        <div className="mt-4">
          <TopSetChart />
        </div>
      </div>

      <div>
        <h3 className="text-xl tracking-tight text-ink">Best top set per compound lift</h3>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
              <tr>
                {["Lift", "Variant", "Best top set", "Date"].map((column) => (
                  <th key={column} scope="col" className="px-3 py-3 font-normal">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bests.map((row) => (
                <tr key={`${row.family}-${row.variant}`} className="border-t border-line">
                  <td className="px-3 py-3 text-ink">{row.familyName}</td>
                  <td className="px-3 py-3 text-muted">{row.variant}</td>
                  <td className="px-3 py-3 text-ink tabular-nums">{topSetLabel(row.best)}</td>
                  <td className="px-3 py-3 text-muted">{tieDates(row.best, row.ties)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          There is no barbell back squat and no Romanian deadlift in the log. The squat variants are assisted pistol squats,
          jump squats, bodyweight squats, Bulgarian split squats, and one landmine squat and press.
        </p>
      </div>

      <div>
        <h3 className="text-xl tracking-tight text-ink">Check these</h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Suspicious rows stay visible. They are flagged here instead of being deleted or quietly corrected.
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {FLAGS.map((flag) => (
            <li key={flag.what} className="rounded-2xl border border-line bg-canvas px-4 py-3">
              <p className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">{flag.date}</p>
              <p className="mt-1 text-ink">{flag.what}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{flag.why}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-xl tracking-tight text-ink">Lifting sessions</h3>
        <p className="mt-2 text-sm text-muted">Newest first. Open a session for its exercises and sets.</p>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {ordered.map((session) => {
            const setTotal = session.exercises.reduce((sum, exercise) => sum + exercise.sets.length, 0);
            const url = links[session.id];
            return (
              <details key={session.id} className="group py-3">
                <summary className="cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
                  <span className="font-medium text-ink">{formatFullDate(session.date)}</span>
                  <span className="text-muted">
                    {" "}
                    · {session.name} · {formatOneDecimal(session.min)} min · {session.exercises.length}{" "}
                    {session.exercises.length === 1 ? "exercise" : "exercises"} · {setTotal} sets
                  </span>
                </summary>
                <div className="mt-3 overflow-x-auto">
                  <p className="mb-3 text-sm text-muted">
                    {url ? (
                      <a href={url} className="text-low underline decoration-line underline-offset-4" target="_blank" rel="noreferrer">
                        Open on Strava
                      </a>
                    ) : (
                      <span>Strava link omitted on the public site.</span>
                    )}
                    {session.avg !== null ? ` · avg HR ${session.avg}` : ""}
                  </p>
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
                      <tr>
                        <th scope="col" className="py-2 pr-3 font-normal">
                          Exercise
                        </th>
                        <th scope="col" className="py-2 font-normal">
                          Sets
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {session.exercises.map((exercise, index) => (
                        <tr key={`${exercise.name}-${index}`} className="border-t border-line">
                          <th scope="row" className="py-2 pr-3 font-medium text-ink">
                            {exercise.name}
                          </th>
                          <td className="py-2 text-muted">{exercise.sets.map(formatSet).join(", ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
</div>
      </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
