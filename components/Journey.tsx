"use client";

import { useSyncExternalStore } from "react";
import {
  EDUCATION,
  ORGANIZATIONS,
  VOLUNTEERING,
  WORK,
  type TimelineEntry,
} from "@/data/portfolio";

// ---- Months, counted as year * 12 + month so they compare as plain numbers ----
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toMonth = (s: string) => Number(s.slice(-4)) * 12 + MONTHS.indexOf(s.slice(0, 3));
const label = (m: number) => `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;

/** "Nov 2025 – now" → start and end month; "Sep 2026" is a single month. */
function span(period: string, now: number) {
  const [from, to = from] = period.split(" – ");
  return { start: toMonth(from), end: to === "now" ? now : toMonth(to) };
}

const monthInWib = () => {
  const d = new Date(Date.now() + 7 * 3_600_000);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};
const never = () => () => {};

const ACTIVITIES = [
  ...ORGANIZATIONS.map((e) => ({ ...e, volunteer: false })),
  ...VOLUNTEERING.map((e) => ({ ...e, volunteer: true })),
];
const FIRST_MONTH = Math.min(...ACTIVITIES.map((e) => span(e.period, Infinity).start));
const MAX_MONTHS = 24; // past this the scale scrolls forward instead of shrinking

function Points({ points, className = "" }: { points: string[]; className?: string }) {
  return (
    <ul className={`max-w-prose list-disc space-y-1.5 pl-5 font-body ${className}`}>
      {points.map((pt) => (
        <li key={pt}>{pt}</li>
      ))}
    </ul>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <p className="w-fit rounded-sm bg-secondary px-3 py-1 font-body text-sm font-bold text-on-secondary">
      {children}
    </p>
  );
}

/** Paid work leads, at full volume. */
function Work({ entry }: { entry: TimelineEntry }) {
  return (
    <article className="grid gap-x-10 gap-y-4 rounded-lg bg-primary p-5 text-on-primary shadow-[4px_4px_0px_#413333] md:grid-cols-[5fr_7fr] md:p-7">
      <div>
        <h4 className="font-display text-2xl leading-tight sm:text-3xl">{entry.org}</h4>
        <p className="mt-2 font-body text-base font-bold">{entry.role}</p>
        <p className="mt-1 font-body text-sm">{entry.period}</p>
      </div>
      <Points points={entry.points} className="text-base leading-7" />
    </article>
  );
}

function School({ entry }: { entry: TimelineEntry }) {
  return (
    <article className="rounded-lg bg-surface-container-low p-5 shadow-[4px_4px_0px_#413333] md:p-6">
      {entry.highlight && <Tag>{entry.highlight}</Tag>}
      <h4 className="font-display mt-4 text-xl leading-tight text-on-surface">{entry.org}</h4>
      <p className="mt-2 font-body text-sm leading-[22px] font-bold text-on-surface">{entry.role}</p>
      <p className="font-body text-sm leading-[22px] text-on-surface-variant">{entry.period}</p>
      <Points points={entry.points} className="mt-3 text-sm leading-[22px] text-on-surface-variant" />
    </article>
  );
}

/** One block per month, like an energy bar. Every row shares the same scale. */
function MonthBar({ period, first, now }: { period: string; first: number; now: number }) {
  const { start, end } = span(period, now);
  return (
    <span className="flex h-4 gap-[3px]" aria-hidden="true">
      {Array.from({ length: now ? now - first + 1 : 0 }, (_, i) => first + i).map((m) => (
        <span
          key={m}
          className={`flex-1 ${m >= start && m <= end ? "bg-secondary" : "bg-surface-container-highest"}`}
        />
      ))}
    </span>
  );
}

const ROW = "grid gap-x-8 gap-y-3 py-4 md:grid-cols-[5fr_5fr_4fr] md:items-center";

function Activity({
  entry,
  first,
  now,
}: {
  entry: (typeof ACTIVITIES)[number];
  first: number;
  now: number;
}) {
  const row = (
    <>
      <span className="block pr-8 md:pr-0">
        <span className="block font-body text-base leading-6 font-bold text-on-surface">{entry.role}</span>
        <span className="block font-body text-sm leading-[22px] text-on-surface-variant">
          {entry.org}
          {entry.volunteer && !entry.role.startsWith("Volunteer") && " (volunteer)"}
        </span>
      </span>
      <span className="block font-body text-sm leading-[22px] text-on-surface">
        {entry.highlight ?? entry.points[0]}
      </span>
      <span className="block md:pr-9">
        <MonthBar period={entry.period} first={first} now={now} />
        <span className="mt-1 block font-body text-xs text-on-surface-variant">{entry.period}</span>
      </span>
    </>
  );

  // Nothing more to say than the line already shown: no toggle
  if (!entry.highlight) return <div className={ROW}>{row}</div>;
  return (
    <details className="activity">
      <summary className={`${ROW} relative cursor-pointer`}>
        {row}
        <span
          className="activity-arrow material-symbols-outlined absolute top-4 right-0 text-[24px] text-on-surface md:top-1/2 md:-mt-3"
          aria-hidden="true"
        >
          expand_more
        </span>
      </summary>
      <Points points={entry.points} className="pb-5 text-sm leading-[22px] text-on-surface-variant" />
    </details>
  );
}

/** Work, education, organizations and volunteering from the CV. */
export function Journey() {
  // 0 until the browser takes over: "now" must not freeze at deploy time
  const now = useSyncExternalStore(never, monthInWib, () => 0);
  const first = Math.max(FIRST_MONTH, now - MAX_MONTHS + 1);

  return (
    <div id="experience" className="scroll-mt-24 pt-4">
      <h3 className="font-display mb-5 text-2xl text-on-surface uppercase sm:text-3xl">Experience</h3>
      <div className="space-y-5">
        {WORK.map((e) => (
          <Work key={e.id} entry={e} />
        ))}
        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION.map((e) => (
            <School key={e.id} entry={e} />
          ))}
        </div>
      </div>

      <div className="mt-10 grid items-end gap-x-8 md:grid-cols-[5fr_5fr_4fr]">
        <h4 className="font-display text-xl text-on-surface md:col-span-2">Organizations and volunteering</h4>
        <p
          className="hidden min-h-5 justify-between pr-9 font-body text-xs text-on-surface-variant md:flex"
          aria-hidden="true"
        >
          {now > 0 && (
            <>
              <span>{label(first)}</span>
              <span>{label(now)}</span>
            </>
          )}
        </p>
      </div>
      <div className="log-rows mt-3">
        {ACTIVITIES.map((e) => (
          <Activity key={e.id} entry={e} first={first} now={now} />
        ))}
      </div>
    </div>
  );
}
