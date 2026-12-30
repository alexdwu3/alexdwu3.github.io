import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 weekly split",
  description:
    "2027 weekly training split from Monday, January 25, 2027, after the mile build ends January 24.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/training" },
};

type SessionKind = "lower" | "upper" | "run" | "tempo";

type Move = {
  name: string;
  sets?: string;
  note?: string;
  pair?: {
    name: string;
    sets?: string;
    note?: string;
  };
};

type Day = {
  id: string;
  weekday: string;
  short: string;
  title: string;
  place?: string;
  duration?: string;
  kind: SessionKind;
  moves: Move[];
  notes?: string[];
};

const kindLabel: Record<SessionKind, string> = {
  lower: "Lower",
  upper: "Upper",
  run: "Easy run",
  tempo: "Tempo",
};

const kindDot: Record<SessionKind, string> = {
  lower: "bg-amber",
  upper: "bg-low",
  run: "bg-mid",
  tempo: "bg-high",
};

const goals = [
  "Stay under 20% BF",
  "Gain ~10 lb muscle",
  "V-taper (delts, chest, upper back)",
  "Squat: 1.5x bodyweight x 5",
  "Incline: 1x bodyweight x 5 (DBs: roughly 60-65 lb DBs x 5; no straight bar)",
];

const rules = [
  "All lifts 5-10 reps (reps aren't listed per exercise; sets only)",
  "Gym sessions under 1 hour, ideally 45 min",
  "Train alone: bias lifts that are easy to take to failure without a spotter",
  "Commercial gym 1 day/week; other days work gym (DBs, Smith, limited cables)",
  "Elbow: no straight bar press/curl, no heavy eccentric snapping. Neutral grips, DBs.",
  "Progress by adding a rep within 5-10, then load",
  "Daily: 10k steps (walking on non-running days)",
];

const days: Day[] = [
  {
    id: "monday",
    weekday: "Monday",
    short: "Mon",
    title: "Lower A, heavy",
    place: "work gym",
    duration: "45 min",
    kind: "lower",
    moves: [
      { name: "Smith squat", sets: "3 sets" },
      { name: "Trap bar deadlift", sets: "3 sets" },
      { name: "Leg curl", sets: "2 sets" },
      { name: "Ab roller", sets: "2 sets" },
      { name: "Ankle dorsiflexion", note: "2 rounds of 8 pulsing stretches per side" },
    ],
  },
  {
    id: "tuesday",
    weekday: "Tuesday",
    short: "Tue",
    title: "Upper A",
    place: "work gym",
    duration: "45 min",
    kind: "upper",
    moves: [
      {
        name: "Incline DB press",
        sets: "3 sets",
        pair: {
          name: "Incline DB curl",
          sets: "2 sets",
          note: "same bench; goes first while fresh",
        },
      },
      {
        name: "Weighted pull-up",
        sets: "3 sets",
        note: "Full rest between sets (neutral grip if elbow complains)",
      },
      {
        name: "DB lateral raise",
        sets: "3 sets",
        pair: {
          name: "Incline DB skull crusher",
          sets: "2 sets",
          note: "Neutral grip, lower beside the head; dump the DBs to the floor at failure",
        },
      },
    ],
  },
  {
    id: "wednesday",
    weekday: "Wednesday",
    short: "Wed",
    title: "Easy run",
    duration: "45 min",
    kind: "run",
    moves: [{ name: "Easy, conversational effort" }],
  },
  {
    id: "thursday",
    weekday: "Thursday",
    short: "Thu",
    title: "Lower B, hard",
    place: "work gym",
    duration: "45 min",
    kind: "lower",
    moves: [
      { name: "Bulgarian split squat", sets: "3 sets per leg" },
      { name: "Box step-up", sets: "2 sets per leg" },
      {
        name: "Leg curl",
        sets: "2 sets",
        note: "Alternate weeks: Nordic curl or single-leg RDL instead",
        pair: { name: "Ab roller", sets: "2 sets" },
      },
    ],
    notes: ["48h before Saturday's tempo; if legs drag Saturday, keep Thursday lighter."],
  },
  {
    id: "friday",
    weekday: "Friday",
    short: "Fri",
    title: "Upper B",
    place: "work gym",
    duration: "45 min",
    kind: "upper",
    moves: [
      {
        name: "V-grip pulldown",
        sets: "3 sets",
        pair: { name: "Triceps pushdown", sets: "2 sets" },
      },
      {
        name: "Incline DB press",
        sets: "3 sets",
        pair: { name: "Incline DB curl", sets: "2 sets" },
      },
      {
        name: "Horizontal row",
        sets: "3 sets",
        pair: { name: "DB lateral raise", sets: "3 sets" },
      },
    ],
  },
  {
    id: "saturday",
    weekday: "Saturday",
    short: "Sat",
    title: "Parkrun as a tempo run",
    kind: "tempo",
    moves: [
      { name: "5K at tempo (comfortably hard, near-threshold) effort" },
      { name: "Step goal: 10k" },
    ],
    notes: ["Weekly intensity session that maintains mile fitness"],
  },
  {
    id: "sunday",
    weekday: "Sunday",
    short: "Sun",
    title: "Easy run",
    duration: "45 min (rest if beat)",
    kind: "run",
    moves: [{ name: "Easy, conversational effort" }, { name: "Step goal: 20k" }],
  },
];

function sessionMeta(day: Day) {
  return [day.place, day.duration].filter(Boolean).join(" · ");
}

function MoveRow({ move }: { move: Move }) {
  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 text-base leading-6 text-ink">{move.name}</p>
        {move.sets ? (
          <p className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-meta uppercase">{move.sets}</p>
        ) : null}
      </div>
      {move.note ? <p className="mt-1 text-sm leading-6 text-muted">{move.note}</p> : null}
      {move.pair ? (
        <div className="mt-2 rounded-xl border border-line bg-panel px-3 py-2.5">
          <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">SS with</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <p className="min-w-0 text-base leading-6 text-ink">{move.pair.name}</p>
            {move.pair.sets ? (
              <p className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-meta uppercase">{move.pair.sets}</p>
            ) : null}
          </div>
          {move.pair.note ? <p className="mt-1 text-sm leading-6 text-muted">{move.pair.note}</p> : null}
        </div>
      ) : null}
    </li>
  );
}

export default function TrainingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Training · 2027</p>
      <h1 className="mt-4 max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">2027 weekly split</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        From Mon Jan 25, 2027, after the mile build ends Jan 24.
      </p>

      <section aria-labelledby="week-glance" className="mt-10">
        <h2 id="week-glance" className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
          Week at a glance
        </h2>
        <ol className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel sm:grid sm:grid-cols-4 sm:divide-y-0 sm:gap-2 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent lg:grid-cols-7">
          {days.map((day) => (
            <li key={day.id}>
              <a
                href={`#${day.id}`}
                className="flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-200 hover:bg-panel-2 sm:min-h-[5.25rem] sm:flex-col sm:items-start sm:rounded-2xl sm:border sm:border-line sm:bg-panel sm:px-3 sm:hover:border-low"
              >
                <span className="flex w-12 shrink-0 items-center gap-2 sm:w-auto">
                  <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${kindDot[day.kind]}`} />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{day.short}</span>
                </span>
                <span className="min-w-0 flex-1 text-sm leading-5 text-ink sm:mt-2 sm:flex-none">{day.title}</span>
                {day.duration ? (
                  <span className="shrink-0 text-xs leading-4 text-muted sm:mt-1">{day.duration}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm leading-6 text-muted">Daily: 10k steps (walking on non-running days)</p>
      </section>

      <section aria-labelledby="days" className="mt-12 border-t border-line pt-10">
        <h2 id="days" className="text-2xl tracking-tight text-ink md:text-3xl">
          Each day
        </h2>
        <div className="mt-6 flex flex-col gap-4">
          {days.map((day) => {
            const meta = sessionMeta(day);
            return (
              <article
                key={day.id}
                id={day.id}
                className="scroll-mt-28 rounded-2xl border border-line bg-canvas px-4 py-4 sm:px-5 sm:py-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-meta uppercase">
                    <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${kindDot[day.kind]}`} />
                    {day.weekday}
                  </p>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{kindLabel[day.kind]}</p>
                </div>
                <h3 className="mt-2 text-xl tracking-tight text-ink">{day.title}</h3>
                {meta ? <p className="mt-1 text-sm leading-6 text-muted">{meta}</p> : null}
                <ul className="mt-4 divide-y divide-line">
                  {day.moves.map((move) => (
                    <MoveRow key={move.name} move={move} />
                  ))}
                </ul>
                {day.notes?.map((note) => (
                  <p key={note} className="mt-4 text-sm leading-6 text-muted">
                    {note}
                  </p>
                ))}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="goals" className="mt-12 border-t border-line pt-10">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">2027</p>
        <h2 id="goals" className="mt-3 text-2xl tracking-tight text-ink md:text-3xl">
          Goals
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Starting point: ~153-155 lb, ~18.7% BF, ~118.5 lb lean mass.
        </p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {goals.map((goal) => (
            <li key={goal} className="rounded-2xl border border-line bg-panel px-4 py-3 text-base leading-6 text-ink">
              {goal}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rules" className="mt-12 border-t border-line pt-10">
        <h2 id="rules" className="text-2xl tracking-tight text-ink md:text-3xl">
          Rules
        </h2>
        <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
          {rules.map((rule) => (
            <li key={rule} className="px-4 py-3 text-base leading-6 text-ink">
              {rule}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
