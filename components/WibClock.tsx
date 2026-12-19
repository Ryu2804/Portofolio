"use client";

import { useSyncExternalStore } from "react";

const WIB_TIME = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
const timeInWib = () => WIB_TIME.format(new Date()); // "21:43:07"

// Ticks on the second itself, so the clock never drifts or skips one.
const everySecond = (onChange: () => void) => {
  let t = 0;
  const schedule = () => {
    t = window.setTimeout(() => {
      onChange();
      schedule();
    }, 1000 - (Date.now() % 1000));
  };
  schedule();
  return () => window.clearTimeout(t);
};

// 11×11 pixel art; only the one matching the theme is displayed
const SUN = "M5 0h1v2h-1zM5 9h1v2h-1zM0 5h2v1h-2zM9 5h2v1h-2zM1 1h1v1h-1zM9 1h1v1h-1zM1 9h1v1h-1zM9 9h1v1h-1zM4 3h3v1h-3zM3 4h5v3h-5zM4 7h3v1h-3z";
const MOON = "M4 0h3v1h-3zM2 1h4v1h-4zM1 2h4v1h-4zM1 3h3v1h-3zM0 4h4v3h-4zM1 7h4v1h-4zM1 8h5v1h-5zM9 7h1v1h-1zM8 8h2v1h-2zM2 9h7v1h-7zM4 10h3v1h-3z";

/** One split-flap pair. Keyed by digit, so only a digit that changed flips. */
function Pair({ digits }: { digits: string }) {
  return (
    <span className="flex gap-[2px]">
      {[0, 1].map((i) => (
        <span key={i} className="flap">
          <span key={digits[i]} className="flap-digit">
            {digits[i]}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Live Jakarta time in the header; doubles as the link back to the top. */
export function WibClock() {
  // Blank tiles until the browser takes over: a prerendered time would be stale
  const time = useSyncExternalStore(everySecond, timeInWib, () => "");
  const [h = "", m = "", s = ""] = time.split(":");

  return (
    <a
      href="#"
      title="Back to top"
      aria-label={time ? `Jakarta time ${h}:${m} WIB. Back to top` : "Back to top"}
      className="group flex items-center gap-2.5 rounded-sm"
    >
      <svg
        viewBox="0 0 11 11"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0 min-[360px]:h-[33px] min-[360px]:w-[33px] transition-transform duration-200 group-hover:-translate-y-1"
      >
        <path className="day-only" fill="#f2765e" d={SUN} />
        <path className="night-only" fill="#f5ebdd" d={MOON} />
      </svg>
      <span className="font-display flex items-center gap-1 text-[22px] text-inverse-on-surface" aria-hidden="true">
        <Pair digits={h} />
        <span className="text-on-surface">:</span>
        <Pair digits={m} />
        {/* seconds only where the header has room for them */}
        <span className="hidden items-center gap-1 sm:flex lg:hidden xl:flex">
          <span className="text-on-surface">:</span>
          <Pair digits={s} />
        </span>
      </span>
      <span className="flex flex-col gap-0.5 leading-none text-on-surface" aria-hidden="true">
        <span className="font-label hidden text-[13px] font-bold min-[400px]:block">Jakarta</span>
        <span className="font-display text-sm leading-none">WIB</span>
      </span>
    </a>
  );
}
