type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function ArrowUpRight({ className = "size-4" }: P) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth={1.4} className={className} {...base}>
      <path d="M4.67 11.33 11.33 4.67M5.33 4.67h6v6" />
    </svg>
  );
}

export function UserIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </svg>
  );
}

export function EyeIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function CheckIcon({ className = "size-3" }: P) {
  return (
    <svg viewBox="0 0 12 12" strokeWidth={1.2} className={className} {...base}>
      <path d="m2.5 6.2 2.2 2.2 4.8-4.8" />
    </svg>
  );
}

export function AwardIcon({ className = "size-7" }: P) {
  return (
    <svg viewBox="0 0 28 28" strokeWidth={1.5} className={className} {...base}>
      <circle cx="14" cy="9.3" r="7" />
      <path d="m9.7 15.8-1.5 8.5L14 21.6l5.8 2.7-1.5-8.5" />
    </svg>
  );
}

export function TranslateIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 20 20" strokeWidth={1.67} className={className} {...base}>
      <path d="M4.2 6.7 9.2 6.7M6.7 1.7v.8M5.8 11.7c1.9-1 3.3-2.7 3.9-5M3.3 4.2c.8 3.6 3.2 6.2 6.7 7.5M11.7 18.3l3.3-8.3 3.3 8.3M12.5 16.2h5" />
    </svg>
  );
}

export function WhatsappIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M3 21l1.65-4.9A8.5 8.5 0 1 1 8 19.4L3 21Z" />
      <path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2L9 8.5Z" />
    </svg>
  );
}

export function MenuIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.75} className={className} {...base}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.75} className={className} {...base}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function TelegramIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M21 4 3 11l5.5 2L10 19l3-3.5 4.5 3.5L21 4Z" />
      <path d="m8.5 13 8-5.5" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function YoutubeIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </svg>
  );
}

export function ChevronIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={2} className={className} {...base}>
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
