"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { resetSiteSection, saveSiteSection, uploadSiteImage, uploadSiteVideo } from "@/lib/site/actions";
import { isL, localeMeta, locales, type L, type Locale } from "@/lib/site/locales";
import { fieldMeta, type FieldMeta } from "@/lib/site/schema";
import type { ActionState } from "@/lib/action-state";

type Path = (string | number)[];
type Json = unknown;

const metaKey = (section: string, path: Path) => [section, ...path.filter((p) => typeof p === "string")].join(".");

function setAt(root: Json, path: Path, value: Json): Json {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = root.slice();
    copy[head as number] = setAt(copy[head as number], rest, value);
    return copy;
  }
  const obj = { ...(root as Record<string, Json>) };
  obj[head as string] = setAt(obj[head as string], rest, value);
  return obj;
}

/** An empty copy of `x` (texts cleared, lists emptied) - the starting point of a new list item. */
function blank(x: Json, section: string, path: Path): Json {
  if (isL(x)) return { ru: "", kk: "", en: "" };
  if (typeof x === "boolean") return true;
  if (typeof x === "string") return fieldMeta[metaKey(section, path)]?.options?.[0]?.value ?? "";
  if (Array.isArray(x)) return [];
  if (x && typeof x === "object") {
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, blank(v, section, [...path, k])]));
  }
  return x;
}

/** The default node at a path (arrays → their first item), used as the template for new items. */
function templateAt(defaults: Json, path: Path): Json {
  let node = defaults;
  for (const p of path) {
    if (Array.isArray(node)) node = node[0];
    if (typeof p === "string" && node && typeof node === "object") node = (node as Record<string, Json>)[p];
  }
  return node;
}

const lead = "text-sm font-medium text-slate-800";
const box = "rounded-2xl border border-slate-200 bg-white p-4 sm:p-5";

export function SiteEditor({
  section,
  initial,
  defaults,
}: {
  section: string;
  initial: Json;
  defaults: Json;
}) {
  const [value, setValue] = useState<Json>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [state, action] = useActionState<ActionState, FormData>(saveSiteSection.bind(null, section), {});
  const json = useMemo(() => JSON.stringify(value), [value]);
  const dirty = json !== saved;

  // after a successful save, what was submitted becomes the new baseline
  const submitted = useRef(saved);
  useEffect(() => {
    if (state.ok) setSaved(submitted.current);
  }, [state]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const ctx: Ctx = { section, defaults, set: (path, v) => setValue((cur: Json) => setAt(cur, path, v)) };

  return (
    <div>
      <form action={action} onSubmit={() => (submitted.current = json)}>
        <input type="hidden" name="data" value={json} />
        <div className="space-y-4">
          <Node ctx={ctx} path={[]} value={value} top />
        </div>

        <div className="sticky bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-20 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur lg:bottom-4">
          <SaveButton dirty={dirty} />
          <p className="min-w-0 flex-1 text-sm" role="status">
            {state.error ? (
              <span className="text-rose-700">{state.error}</span>
            ) : dirty ? (
              <span className="text-amber-700">Есть несохранённые изменения</span>
            ) : state.ok && state.message ? (
              <span className="text-emerald-700">{state.message}</span>
            ) : (
              <span className="text-slate-500">Сохранение сразу публикует изменения на сайте (RU, KZ, EN)</span>
            )}
          </p>
        </div>
      </form>

      <ResetForm section={section} />
    </div>
  );
}

function SaveButton({ dirty }: { dirty: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || !dirty} className="btn-primary">
      {pending ? "Сохраняем…" : "Сохранить и опубликовать"}
    </button>
  );
}

function ResetForm({ section }: { section: string }) {
  const [state, action] = useActionState<ActionState, FormData>(resetSiteSection.bind(null, section), {});
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Вернуть для этого раздела стандартные тексты? Ваши правки в нём будут удалены.")) e.preventDefault();
      }}
      className="mt-8 border-t border-slate-200 pt-4"
    >
      <button type="submit" className="btn-ghost btn-sm text-rose-700 hover:bg-rose-50 hover:text-rose-800">
        Вернуть стандартные тексты раздела
      </button>
      {state.error && <p className="mt-2 text-sm text-rose-700">{state.error}</p>}
      {state.ok && state.message && <p className="mt-2 text-sm text-emerald-700">{state.message}</p>}
    </form>
  );
}

type Ctx = { section: string; defaults: Json; set: (path: Path, v: Json) => void };

function labelOf(m: FieldMeta | undefined, path: Path) {
  const last = [...path].reverse().find((p) => typeof p === "string") as string | undefined;
  return m?.label ?? last ?? "";
}

function Node({ ctx, path, value, top }: { ctx: Ctx; path: Path; value: Json; top?: boolean }) {
  const m = fieldMeta[metaKey(ctx.section, path)];

  if (isL(value)) return <LField ctx={ctx} path={path} value={value} meta={m} />;
  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2.5 text-sm text-slate-800">
        <input type="checkbox" checked={value} onChange={(e) => ctx.set(path, e.target.checked)} className="size-4 rounded border-slate-300" />
        {labelOf(m, path)}
      </label>
    );
  }
  if (typeof value === "string") return <TextField ctx={ctx} path={path} value={value} meta={m} />;
  if (Array.isArray(value)) return <ListField ctx={ctx} path={path} value={value} meta={m} />;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, Json>);
    const children = entries.map(([k, v]) => <Node key={k} ctx={ctx} path={[...path, k]} value={v} />);
    if (top) {
      // plain texts of the section in one card, lists / groups as their own blocks
      return <>{children}</>;
    }
    return (
      <div className="space-y-4">
        {m?.label && <p className={lead}>{m.label}</p>}
        {children}
      </div>
    );
  }
  return null;
}

function Label({ meta, path, children }: { meta?: FieldMeta; path: Path; children?: React.ReactNode }) {
  return (
    <div className="mb-1.5">
      <p className={lead}>
        {labelOf(meta, path)} {children}
      </p>
      {meta?.hint && <p className="text-xs text-slate-500">{meta.hint}</p>}
    </div>
  );
}

const control = "input";

function LField({ ctx, path, value, meta }: { ctx: Ctx; path: Path; value: L; meta?: FieldMeta }) {
  return (
    <div className={box}>
      <Label meta={meta} path={path} />
      <div className="space-y-2">
        {locales.map((loc) => (
          <LangRow key={loc} loc={loc}>
            {meta?.video || meta?.image ? (
              <UploadField kind={meta.video ? "video" : "image"} value={value[loc]} onChange={(v) => ctx.set([...path, loc], v)} />
            ) : meta?.long ? (
              <textarea
                value={value[loc]}
                rows={3}
                onChange={(e) => ctx.set([...path, loc], e.target.value)}
                className={`${control} resize-y`}
                lang={localeMeta[loc].htmlLang}
              />
            ) : (
              <input
                value={value[loc]}
                onChange={(e) => ctx.set([...path, loc], e.target.value)}
                className={control}
                lang={localeMeta[loc].htmlLang}
              />
            )}
          </LangRow>
        ))}
      </div>
    </div>
  );
}

function LangRow({ loc, children }: { loc: Locale; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-2 w-8 shrink-0 rounded-md bg-slate-100 py-1 text-center text-[11px] font-semibold text-slate-600">{localeMeta[loc].chip}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function TextField({ ctx, path, value, meta }: { ctx: Ctx; path: Path; value: string; meta?: FieldMeta }) {
  return (
    <div className={box}>
      <Label meta={meta} path={path} />
      {meta?.video ? (
        <UploadField kind="video" value={value} onChange={(v) => ctx.set(path, v)} />
      ) : meta?.image ? (
        <UploadField kind="image" value={value} onChange={(v) => ctx.set(path, v)} />
      ) : meta?.options ? (
        <select value={value} onChange={(e) => ctx.set(path, e.target.value)} className={control}>
          {meta.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : meta?.long ? (
        <textarea value={value} rows={3} onChange={(e) => ctx.set(path, e.target.value)} className={`${control} resize-y`} />
      ) : (
        <input value={value} placeholder={meta?.placeholder} onChange={(e) => ctx.set(path, e.target.value)} className={control} />
      )}
    </div>
  );
}

/** File picker: "Выбрать файл" → shows the chosen name → "Загрузить". No typing of paths. */
function UploadField({
  kind,
  value,
  onChange,
}: {
  kind: "image" | "video";
  value: string;
  onChange: (v: string) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const isVideo = kind === "video";

  async function upload() {
    if (!file) return;
    setBusy(true);
    setErr("");
    const fd = new FormData();
    fd.set("file", file);
    try {
      const res = await (isVideo ? uploadSiteVideo(fd) : uploadSiteImage(fd));
      if (res.url) {
        onChange(res.url);
        setFile(null);
        if (input.current) input.current.value = "";
      } else setErr(res.error ?? "Не удалось загрузить");
    } catch {
      setErr("Не удалось загрузить: файл слишком большой или пропало соединение");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-wrap items-start gap-3">
      <div className={`grid shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${isVideo ? "h-28 w-20" : "size-20"}`}>
        {!value ? (
          <span className="text-xs text-slate-400">нет</span>
        ) : isVideo ? (
          <video src={value} controls preload="metadata" className="size-full bg-black object-contain" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="size-full object-cover" />
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy} onClick={() => input.current?.click()} className="btn-secondary btn-sm">
            Выбрать файл
          </button>
          <span className="min-w-0 truncate text-sm text-slate-600">{file ? file.name : "Файл не выбран"}</span>
          <input
            ref={input}
            type="file"
            accept={isVideo ? "video/mp4,video/webm,video/quicktime,.mp4,.m4v,.mov,.webm" : "image/*"}
            hidden
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              setErr("");
            }}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" disabled={!file || busy} onClick={upload} className="btn-primary btn-sm disabled:opacity-50">
            {busy ? "Загружаем… не закрывайте страницу" : "Загрузить"}
          </button>
          {value && !busy && isVideo && (
            <button type="button" onClick={() => onChange("")} className="text-xs text-rose-700 hover:underline">
              Убрать видео
            </button>
          )}
          {err && <span className="text-xs text-rose-700">{err}</span>}
        </div>
      </div>
    </div>
  );
}

function ListField({ ctx, path, value, meta }: { ctx: Ctx; path: Path; value: Json[]; meta?: FieldMeta }) {
  const fixed = !!meta?.fixed;
  const template = templateAt(ctx.defaults, path);
  const templateItem = Array.isArray(template) && template.length ? template[0] : { ru: "", kk: "", en: "" };
  const name = meta?.itemName ?? "элемент";
  const simple = value.length > 0 ? value.every((v) => isL(v)) : isL(templateItem);

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const copy = value.slice();
    [copy[i], copy[j]] = [copy[j], copy[i]];
    ctx.set(path, copy);
  };
  const remove = (i: number) => ctx.set(path, value.filter((_, k) => k !== i));
  const add = () => ctx.set(path, [...value, blank(templateItem, ctx.section, [...path])]);

  const controls = (i: number) =>
    fixed ? null : (
      <div className="flex shrink-0 items-center gap-1">
        <IconBtn label="Выше" disabled={i === 0} onClick={() => move(i, -1)}>↑</IconBtn>
        <IconBtn label="Ниже" disabled={i === value.length - 1} onClick={() => move(i, 1)}>↓</IconBtn>
        <IconBtn
          label="Удалить"
          danger
          onClick={() => {
            if (confirm("Удалить этот элемент?")) remove(i);
          }}
        >
          ✕
        </IconBtn>
      </div>
    );

  return (
    <div className={box}>
      <Label meta={meta} path={path}>
        <span className="font-normal text-slate-400">· {value.length}</span>
      </Label>

      <div className="space-y-3">
        {value.map((item, i) => {
          if (simple) {
            return (
              <div key={i} className="flex items-start gap-2 rounded-xl border border-slate-200 p-3">
                <div className="min-w-0 flex-1 space-y-2">
                  {locales.map((loc) => (
                    <LangRow key={loc} loc={loc}>
                      <input
                        value={(item as L)[loc]}
                        onChange={(e) => ctx.set([...path, i, loc], e.target.value)}
                        className={control}
                        lang={localeMeta[loc].htmlLang}
                      />
                    </LangRow>
                  ))}
                </div>
                {controls(i)}
              </div>
            );
          }
          const titleKey = meta?.itemTitle;
          const rawTitle = titleKey && item && typeof item === "object" ? (item as Record<string, Json>)[titleKey] : undefined;
          const title = isL(rawTitle) ? rawTitle.ru : typeof rawTitle === "string" ? rawTitle : "";
          return (
            <details key={i} open={value.length <= 1} className="group rounded-xl border border-slate-200 bg-slate-50/60 open:bg-white">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-3 [&::-webkit-details-marker]:hidden">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-slate-200/70 text-xs font-semibold text-slate-600">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-900">{title || `(${name} без названия)`}</span>
                {controls(i)}
                <span aria-hidden className="text-slate-400 transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-4 border-t border-slate-200 p-3 sm:p-4">
                <Node ctx={ctx} path={[...path, i]} value={item} top />
              </div>
            </details>
          );
        })}
      </div>

      {!fixed && (
        <button type="button" onClick={add} className="btn-secondary btn-sm mt-3">
          + Добавить {name}
        </button>
      )}
    </div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  disabled,
  danger,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={`grid size-8 place-items-center rounded-lg text-sm transition disabled:opacity-30 ${
        danger ? "text-rose-600 hover:bg-rose-50" : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {children}
    </button>
  );
}
