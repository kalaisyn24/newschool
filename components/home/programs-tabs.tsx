"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/site/content";
import { ArrowUpRight, EyeIcon } from "./icons";

type Programs = SiteContent["programs"];
type Program = Programs["items"][number];
type Labels = Pick<Programs, "about" | "aboutHref" | "dates" | "datesHref" | "listAria">;

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Body of a program: description, facts and the two actions. Shared by tabs (desktop) and accordion (mobile). */
function ProgramBody({ p, labels }: { p: Program; labels: Labels }) {
  return (
    <>
      {p.description.trim() && <p className="font-tight text-sm leading-5 text-[#737a83]">{p.description}</p>}

      {p.facts.length > 0 && (
        <dl className="mt-5 space-y-3">
          {p.facts.map((f, i) => (
            <div key={i} className="flex gap-3">
              <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#289b5f]" />
              <div className="font-tight text-sm leading-5">
                <dt className="text-[#737a83]">{f.label}</dt>
                <dd className="font-semibold text-[#161c1e]">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8 lg:pt-10">
        <a
          href={p.primary.label.trim() ? p.primary.href || labels.aboutHref : labels.aboutHref}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-px-mint px-6 py-4 font-inter text-sm font-medium text-px-teal transition hover:brightness-95 active:scale-[0.98]"
        >
          {p.primary.label.trim() || labels.about} <ArrowUpRight />
        </a>
        <a href={p.secondary.label.trim() ? p.secondary.href || labels.datesHref : labels.datesHref} className="inline-flex items-center gap-2 font-tight text-sm font-semibold text-px-teal hover:underline">
          {p.secondary.label.trim() || labels.dates} <ArrowUpRight />
        </a>
      </div>
    </>
  );
}

/**
 * Programs. Desktop (≥ lg): panel on the left, list of tabs on the right.
 * Mobile: accordion - the first program is open, each item toggles on its own (others stay open).
 */
export function ProgramsTabs({ programs }: { programs: Programs }) {
  const { items, ...labels } = programs;
  return (
    <div data-reveal className="mt-10 lg:mt-12">
      <div className="lg:hidden">
        <ProgramsAccordion programs={items} labels={labels} />
      </div>
      <div className="hidden lg:block">
        <ProgramsDesktop programs={items} labels={labels} />
      </div>
    </div>
  );
}

function ProgramsAccordion({ programs, labels }: { programs: Program[]; labels: Labels }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_-36px_rgba(48,87,92,0.28)]">
      {programs.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={i} className={i > 0 ? "border-t border-px-line/70" : ""}>
            <h3>
              <button
                type="button"
                id={`acc-program-${i}`}
                aria-expanded={isOpen}
                aria-controls={`acc-panel-${i}`}
                onClick={() => toggle(i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition active:bg-px-bg/60"
              >
                <span className={`w-6 shrink-0 font-inter text-[11px] tracking-[0.1em] ${isOpen ? "text-px-deep" : "text-px-body"}`}>
                  {pad(i)}
                </span>
                <span className={`min-w-0 flex-1 font-inter text-base leading-6 font-medium ${isOpen ? "text-px-deep" : "text-[#1b1f22]"}`}>
                  {item.title}
                </span>
                <span
                  aria-hidden
                  className={`grid size-7 shrink-0 place-items-center rounded-full bg-px-bg text-px-deep transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </button>
            </h3>

            {/* grid-rows 0fr → 1fr animates the height without measuring */}
            <div
              id={`acc-panel-${i}`}
              role="region"
              aria-labelledby={`acc-program-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col px-5 pt-1 pb-6" inert={!isOpen}>
                  <span className="mb-3 inline-flex w-fit rounded-full bg-px-mist/45 px-3 py-[7px] font-inter text-[10px] leading-[15px] font-semibold tracking-[0.14em] text-px-deep uppercase">
                    {item.tag}
                  </span>
                  <ProgramBody p={item} labels={labels} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProgramsDesktop({ programs, labels }: { programs: Program[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const p = programs[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,521px)_minmax(0,1fr)] lg:gap-14 xl:gap-[56px]">
      <div
        role="tabpanel"
        id="program-panel"
        aria-labelledby={`program-tab-${active}`}
        className="relative flex min-h-[597px] flex-col rounded-3xl bg-white p-8 shadow-[0_24px_70px_-36px_rgba(48,87,92,0.28)]"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex rounded-full bg-px-mist/45 px-3 py-[7px] font-inter text-[10px] leading-[15px] font-semibold tracking-[0.14em] text-px-deep uppercase">
            {p.tag}
          </span>
          <EyeIcon className="size-6 shrink-0 text-px-deep" />
        </div>

        <h3 className="mt-8 mb-4 font-display text-[32px] leading-8 font-medium text-[#161c1e] uppercase">{p.panelTitle.trim() || p.title}</h3>

        <ProgramBody p={p} labels={labels} />
      </div>

      <div role="tablist" aria-label={labels.listAria} aria-orientation="vertical" className="border-b border-px-line">
        {programs.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={i}
              type="button"
              role="tab"
              id={`program-tab-${i}`}
              aria-selected={on}
              aria-controls="program-panel"
              onClick={() => setActive(i)}
              className={`flex w-full items-center gap-6 rounded-2xl px-4 py-5 text-left transition ${
                on ? "bg-white shadow-[inset_2px_0_0_#30575c]" : "border-t border-px-line first:border-t-0 hover:bg-white/60"
              }`}
            >
              <span className={`w-6 shrink-0 font-inter text-[11px] tracking-[0.1em] ${on ? "text-px-deep" : "text-px-body"}`}>{pad(i)}</span>
              <span className={`min-w-0 flex-1 font-inter text-lg leading-6 font-medium ${on ? "text-px-deep" : "text-[#1b1f22]"}`}>
                {item.title}
              </span>
              <span className="max-w-[150px] text-right font-inter text-xs leading-4 text-px-body">{item.tag}</span>
              <ArrowUpRight className={`size-5 shrink-0 ${on ? "text-px-deep" : "text-px-body"}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
