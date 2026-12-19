"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { PROJECTS, type Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function Screen({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="rounded-lg bg-[#2b2121] p-2.5 sm:p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#2b2121]">
        {project.image && !failed ? (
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

function Details({ project }: { project: Project }) {
  return (
    <div className="flex flex-col items-start">
      <p className="rounded-sm bg-secondary px-3 py-1 font-body text-sm font-bold text-on-secondary">
        {project.result}
      </p>
      <h3 className="font-display mt-4 text-2xl leading-tight text-on-surface sm:text-3xl">
        {project.title}
      </h3>
      {project.subtitle && (
        <p className="mt-1 font-body text-base font-bold text-on-surface">{project.subtitle}</p>
      )}
      <p className="mt-3 max-w-prose font-body text-base leading-7 text-on-surface-variant">
        {project.description}
      </p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-body text-sm leading-[22px] text-on-surface">
        <dt className="text-on-surface-variant">Field</dt>
        <dd className="font-bold">{project.field}</dd>
        <dt className="text-on-surface-variant">Made for</dt>
        <dd className="font-bold">
          {project.client}, {project.year}
        </dd>
      </dl>
      {project.caseUrl && (
        <a
          href={project.caseUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-body text-base font-bold text-on-primary shadow-[3px_3px_0px_#2b2121] transition-all hover:bg-primary-container active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
        >
          {project.caseUrl.includes("github.com") ? "See the code" : "Visit the project site"}
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            open_in_new
          </span>
        </a>
      )}
    </div>
  );
}

/**
 * Projects as a game console: five cartridges over five slots. Picking one
 * plugs it in and loads it on the screen. Built as a standard tab list, so
 * arrow keys work and screen readers announce it.
 */
export function ProjectConsole() {
  const [loaded, setLoaded] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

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
    setLoaded(next);
    tabs.current[next]?.focus();
  };

  const columns = { gridTemplateColumns: `repeat(${PROJECTS.length}, minmax(0, 1fr))` };
  const shelf = "grid gap-2 px-3 sm:gap-5 sm:px-8";

  return (
    <section id="cartridges" className="w-full scroll-mt-20 px-4 py-10 lg:px-8">
      <Reveal className="mx-auto w-full max-w-7xl">
        <h2 className="font-display text-3xl text-on-surface uppercase sm:text-4xl">Projects</h2>
        <p className="mt-2 mb-6 font-body text-base text-on-surface-variant">
          Pick a cartridge to load it on the screen.
        </p>

        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={onKeyDown}
          className={`pt-8 ${shelf}`}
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
              tabIndex={i === loaded ? 0 : -1}
              onClick={() => setLoaded(i)}
              className="cartridge -mb-4 flex cursor-pointer flex-col-reverse text-left"
            >
              <span className="cartridge-contacts block" />
              <span className="flex flex-1 flex-col-reverse rounded-t-lg rounded-b-sm bg-[#413333] p-1.5 sm:p-2.5">
                <span
                  className={`flex flex-1 flex-col items-center gap-2 rounded-sm px-1 py-3 lg:items-start lg:p-3 ${p.labelClass}`}
                >
                  <span className="material-symbols-outlined text-[26px] sm:text-[30px]">{p.icon}</span>
                  <span className="font-display hidden text-xs leading-tight lg:block xl:text-base">
                    {p.title}
                  </span>
                </span>
                <span className="cartridge-grip mb-2 block" />
              </span>
            </button>
          ))}
        </div>
        <div className="relative z-10 overflow-hidden rounded-xl border-[3px] border-[#413333] bg-surface-container-high">
          <div className={`bg-[#413333] pb-3 ${shelf}`} style={columns} aria-hidden="true">
            {PROJECTS.map((p) => (
              <span key={p.id} className="mx-[14%] h-3 rounded-b-sm bg-[#1c1515]" />
            ))}
          </div>
          {/* panels share one cell, so the console keeps its size between projects */}
          <div className="grid p-4 sm:p-6 lg:p-8">
            {PROJECTS.map((p, i) => (
              <div
                key={p.id}
                role="tabpanel"
                id={`project-${p.id}`}
                aria-labelledby={`cartridge-${p.id}`}
                className={`col-start-1 row-start-1 grid content-start gap-6 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-10 ${
                  i === loaded ? "" : "invisible"
                }`}
              >
                <div className={i === loaded ? "screen-on" : ""}>
                  <Screen project={p} />
                </div>
                <Details project={p} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
