"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { PROJECTS, type Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";

/** Plays only while its cartridge is loaded and the screen is in view. */
function Clip({ src, poster, active }: { src: string; poster?: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {}); // blocked autoplay: controls remain
      else video.pause();
    }, { threshold: 0.4 });
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [active]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      className="h-full w-full object-contain"
      preload="none"
      muted
      loop
      playsInline
      controls
    />
  );
}

function Screen({ project, active }: { project: Project; active: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="rounded-lg bg-[#2b2121] p-2.5 sm:p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#2b2121]">
        {project.video ? (
          <Clip src={project.video} poster={project.image} active={active} />
        ) : project.image && !failed ? (
          <Image
            src={project.image}
            alt={`Preview of ${project.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-contain"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className={`flex h-full items-center justify-center bg-gradient-to-br ${project.coverGradient}`}
          >
            <span className="material-symbols-outlined text-[72px] text-[#f5ebdd]" aria-hidden="true">
              {project.icon}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const BUTTON =
  "flex items-center gap-2 rounded-sm px-5 py-3 font-body text-base font-bold shadow-[3px_3px_0px_#2b2121] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

function OutLink({ href, className, children }: { href: string; className: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${BUTTON} ${className}`}>
      {children}
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        open_in_new
      </span>
    </a>
  );
}

/** Renders the **marked** parts of a description in bold. */
function Emphasized({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-bold text-on-surface">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Details({ project }: { project: Project }) {
  return (
    <div className="flex flex-col items-start">
      <p className="rounded-sm bg-secondary px-3 py-1 font-body text-sm font-bold text-on-secondary">
        {project.result}
      </p>
      <h3 className="font-display mt-4 text-2xl leading-tight text-on-surface sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-1 font-body text-base font-bold text-on-surface">{project.subtitle}</p>
      <p className="mt-3 max-w-prose font-body text-base leading-7 text-on-surface-variant">
        <Emphasized text={project.description} />
      </p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-body text-sm leading-[22px] text-on-surface">
        <dt className="text-on-surface-variant">Field</dt>
        <dd className="font-bold">{project.field}</dd>
        <dt className="text-on-surface-variant">Made for</dt>
        <dd className="font-bold">
          {project.client}, {project.year}
        </dd>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.demoUrl && (
          <OutLink href={project.demoUrl} className="bg-secondary text-on-secondary hover:bg-secondary-container">
            Try the demo
          </OutLink>
        )}
        {project.caseUrl && (
          <OutLink href={project.caseUrl} className="bg-primary text-on-primary hover:bg-primary-container">
            {project.caseUrl.includes("github.com") ? "See the code" : "Visit the project site"}
          </OutLink>
        )}
      </div>
    </div>
  );
}

/**
 * Projects as a game console: a shelf of cartridges over their slots. Picking
 * one plugs it in and loads it on the screen. Built as a standard tab list, so
 * arrow keys work and screen readers announce it. On phones the shelf scrolls
 * sideways, slots included, so cartridges stay big enough to tap.
 */
export function ProjectConsole() {
  const [loaded, setLoaded] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shelf = useRef<HTMLDivElement>(null);

  const load = (i: number) => {
    setLoaded(i);
    const tab = tabs.current[i];
    const box = shelf.current;
    if (!tab || !box) return;
    // centre the pick on a scrolling shelf, so its neighbours show on both sides
    box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = PROJECTS.length - 1;
    const next = {
      ArrowRight: loaded === last ? 0 : loaded + 1,
      ArrowLeft: loaded === 0 ? last : loaded - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    load(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  const columns = { gridTemplateColumns: `repeat(${PROJECTS.length}, minmax(0, 1fr))` };
  const row = "grid gap-2 px-3 sm:gap-3 sm:px-6";

  return (
    <section id="cartridges" className="w-full scroll-mt-20 px-4 py-10 lg:px-8">
      <Reveal className="mx-auto w-full max-w-7xl">
        <h2 className="font-display text-3xl text-on-surface uppercase sm:text-4xl">Projects</h2>
        <p className="mt-2 font-body text-base text-on-surface-variant">
          Pick a cartridge to load it on the screen.
        </p>

        <div ref={shelf} className="no-scrollbar relative overflow-x-auto overflow-y-hidden">
          {/* 78px per cartridge keeps them tappable; wider screens share the space */}
          <div style={{ minWidth: PROJECTS.length * 78 }}>
            <div
              role="tablist"
              aria-label="Projects"
              onKeyDown={onKeyDown}
              className={`pt-14 ${row}`}
              style={columns}
            >
              {PROJECTS.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`cartridge-${p.id}`}
                  aria-controls={`project-${p.id}`}
                  aria-selected={i === loaded}
                  aria-label={p.title}
                  title={p.title}
                  tabIndex={i === loaded ? 0 : -1}
                  onClick={() => load(i)}
                  className="cartridge -mb-4 flex cursor-pointer flex-col-reverse text-left"
                >
                  <span className="cartridge-contacts block" />
                  <span className="flex flex-1 flex-col-reverse rounded-t-lg rounded-b-sm bg-[#413333] p-1.5 sm:p-2">
                    <span
                      className={`flex flex-1 flex-col items-center gap-2 rounded-sm px-1 py-3 xl:items-start xl:px-2.5 ${p.labelClass}`}
                    >
                      <span className="material-symbols-outlined text-[26px] sm:text-[30px]">{p.icon}</span>
                      <span className="font-display hidden text-sm leading-tight xl:block">
                        {p.shortTitle ?? p.title}
                      </span>
                    </span>
                    <span className="cartridge-grip mb-2 block" />
                  </span>
                </button>
              ))}
            </div>
            <div
              className={`relative z-10 rounded-t-xl bg-[#413333] pt-[3px] pb-3 ${row}`}
              style={columns}
              aria-hidden="true"
            >
              {PROJECTS.map((p) => (
                <span key={p.id} className="mx-[14%] h-3 rounded-b-sm bg-[#1c1515]" />
              ))}
            </div>
          </div>
        </div>

        {/* panels share one cell, so the console keeps its size between projects */}
        <div className="grid rounded-b-xl border-[3px] border-t-0 border-[#413333] bg-surface-container-high p-4 sm:p-6 lg:p-8">
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              role="tabpanel"
              id={`project-${p.id}`}
              aria-labelledby={`cartridge-${p.id}`}
              className={`col-start-1 row-start-1 grid min-w-0 content-start gap-6 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-10 ${
                i === loaded ? "" : "invisible"
              }`}
            >
              <div className={i === loaded ? "screen-on" : ""}>
                <Screen project={p} active={i === loaded} />
              </div>
              <Details project={p} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
