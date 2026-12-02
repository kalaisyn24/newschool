"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import type { ActionState } from "@/lib/action-state";
import { Avatar } from "@/components/ui";
import { Spinner } from "@/components/forms";

const MAX_BYTES = 5 * 1024 * 1024;

/** Picks a picture, checks the 5 MB limit in the browser and uploads it right away. */
export function AvatarUploader({
  name,
  src,
  upload,
  remove,
}: {
  name: string;
  src: string | null;
  upload: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  remove: () => Promise<ActionState>;
}) {
  const [localError, setLocalError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, formAction, uploading] = useActionState(async (prev: ActionState, fd: FormData) => {
    const result = await upload(prev, fd);
    // Drop the local preview once the server answered (the new URL arrives with the refreshed page)
    setPreview((p) => {
      if (p) URL.revokeObjectURL(p);
      return null;
    });
    if (inputRef.current) inputRef.current.value = "";
    return result;
  }, {} as ActionState);
  const [removing, startRemove] = useTransition();

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setLocalError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      e.target.value = "";
      return setLocalError("Выберите изображение (JPG, PNG, WebP, GIF)");
    }
    if (file.size > MAX_BYTES) {
      e.target.value = "";
      return setLocalError(`Файл весит ${(file.size / 1024 / 1024).toFixed(1)} МБ — максимум 5 МБ`);
    }
    setPreview(URL.createObjectURL(file));
    formRef.current?.requestSubmit();
  }

  const busy = uploading || removing;
  const error = localError ?? state.error ?? state.fieldErrors?.avatar;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="relative">
        <Avatar name={name} src={preview ?? src} size={80} />
        {busy && (
          <span className="absolute inset-0 grid place-items-center rounded-full bg-white/60 text-brand-700">
            <Spinner />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <form ref={formRef} action={formAction} className="flex flex-wrap gap-2">
          <label className={`btn-secondary btn-sm cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}>
            {src ? "Сменить фото" : "Загрузить фото"}
            <input
              ref={inputRef}
              type="file"
              name="avatar"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="sr-only"
              onChange={onPick}
              disabled={busy}
            />
          </label>
          {src && (
            <button
              type="button"
              className="btn-ghost btn-sm"
              disabled={busy}
              onClick={() => startRemove(async () => void (await remove()))}
            >
              Удалить
            </button>
          )}
        </form>
        <p className="text-xs text-slate-500">JPG, PNG, WebP или GIF до 5 МБ. Фото будет обрезано до квадрата.</p>
        {error && (
          <p className="text-sm text-rose-700" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
