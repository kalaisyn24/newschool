"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SiteContent } from "@/lib/site/content";
import { ChevronIcon, CloseIcon, UserIcon } from "./icons";

type Stories = SiteContent["stories"];

const AUTOPLAY_MS = 3000;

function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
}
const SLIDE_MS = 500;
/** Copies of the slides kept on each side of the track (enough for the widest view: 4 cards). */
const CLONES = 4;

/**
 * Infinite slider: 1 card on phones, 2 on tablets, 4 on desktop; moves one card every 3 seconds.
 * The track is [4 clones][cards][4 clones]; after sliding onto a clone it silently jumps back to the real card.
 * Card widths use container-query units, so the layout is right in the server HTML (no flash on load).
 */
export function StoriesGrid({ content }: { content: Stories }) {
  const stories = content.items;
  const n = stories.length;
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [hover, setHover] = useState(false);
  const reduced = useReducedMotion();
  const busy = useRef(false);
  const touchX = useRef<number | null>(null);
  const current = openIdx === null ? null : stories[openIdx];

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIdx(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIdx]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (n < 2 || busy.current) return;
      busy.current = true;
      setAnimate(true);
      setPos((p) => p + dir);
      // safety net if the browser never fires transitionend (background tab)
      window.setTimeout(() => (busy.current = false), SLIDE_MS + 150);
    },
    [n],
  );

  // after sliding onto a clone, jump (without animation) to the matching real card
  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    busy.current = false;
    if (pos >= n || pos < 0) {
      setAnimate(false);
      setPos(((pos % n) + n) % n);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    }
  };

  // autoplay: one card every 3 s; paused on hover, while a video is open and with reduced motion
  const logical = n ? ((pos % n) + n) % n : 0;
  const paused = hover || openIdx !== null || reduced || n < 2;
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [logical, paused, go]);

  const src = current?.video.trim() ?? "";
  const track = [
    ...Array.from({ length: CLONES }, (_, k) => ({ i: (((n - CLONES + k) % n) + n) % n, clone: true })),
    ...stories.map((_, i) => ({ i, clone: false })),
    ...Array.from({ length: CLONES }, (_, k) => ({ i: k % n, clone: true })),
  ];

  const arrow =
    "absolute top-[calc(100cqw/var(--pv)*0.7)] z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-px-teal shadow-lg ring-1 ring-px-line/60 transition hover:bg-white hover:scale-105 active:scale-95 sm:size-12";

  return (
    <>
      <div
        data-reveal
        className="relative mt-8 [--pv:1] sm:[--pv:2] lg:[--pv:4]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const x = touchX.current;
          touchX.current = null;
          if (x === null) return;
          const dx = e.changedTouches[0].clientX - x;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="@container -mx-2 overflow-hidden lg:-mx-3" role="region" aria-roledescription="carousel" aria-label={content.title}>
          <div
            className="flex ease-out"
            style={{
              transform: `translateX(calc((${pos} + ${CLONES}) * -100cqw / var(--pv)))`,
              transition: animate ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)` : "none",
            }}
            onTransitionEnd={onTransitionEnd}
          >
            {track.map(({ i, clone }, k) => {
              const s = stories[i];
              return (
                <figure
                  key={k}
                  aria-hidden={clone || undefined}
                  className="shrink-0 px-2 lg:px-3"
                  style={{ width: "calc(100cqw / var(--pv))" }}
                >
                  <button
                    type="button"
                    tabIndex={clone ? -1 : 0}
                    onClick={() => setOpenIdx(i)}
                    aria-label={`${content.watch} ${s.name}`}
                    aria-haspopup="dialog"
                    className="group relative block aspect-[288/403] w-full overflow-hidden bg-px-mist"
                  >
                    <Image
                      src={s.img}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />
                    <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-px-teal shadow-lg backdrop-blur-sm transition group-hover:scale-110 group-active:scale-95 sm:size-[72px]">
                      <svg viewBox="0 0 24 24" aria-hidden className="ml-1 size-6 fill-current sm:size-8">
                        <path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12-7.4a1 1 0 0 0 0-1.72l-12-7.4A1 1 0 0 0 7 4.6Z" />
                      </svg>
                    </span>
                  </button>
                  <figcaption className="mt-5 flex items-start gap-3 sm:gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-px-mint text-px-teal">
                      <UserIcon className="size-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-tight text-base leading-6 font-bold text-[#161c1e]">{s.name}</span>
                      <span className="block font-tight text-sm leading-5 text-px-muted">{s.role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {n > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label={content.prev} className={`${arrow} left-1 sm:-left-1 xl:-left-6`}>
                <ChevronIcon className="size-5 rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={content.next} className={`${arrow} right-1 sm:-right-1 xl:-right-6`}>
                <ChevronIcon className="size-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${content.dialog} ${current.name}`}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpenIdx(null)}
        >
          <div className="relative w-full max-w-[960px]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpenIdx(null)}
              aria-label={content.close}
              autoFocus
              className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            >
              <CloseIcon className="size-5" />
            </button>
            {src ? (
              <video
                key={src}
                src={src}
                poster={current?.img}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={`${content.dialog} ${current?.name}`}
                className="mx-auto max-h-[80vh] w-full rounded-2xl bg-black shadow-2xl"
              />
            ) : (
              <div className="grid aspect-video w-full place-items-center rounded-2xl bg-black p-6 text-center font-inter text-sm text-white/70 shadow-2xl">
                {content.soon}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
