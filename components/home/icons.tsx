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

/* Founder profile icons (24px grid, 1.5 stroke - same family as the icons above) */
export function GraduationIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11.5V16c0 1.3 2.7 3 6 3s6-1.7 6-3v-4.5M22 9v6" />
    </svg>
  );
}

export function CertificateIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 8.5h10M7 12h5M15 16l-1 5 2.5-1.4L19 21l-1-5" />
    </svg>
  );
}

export function BriefcaseIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" />
    </svg>
  );
}

export function TrophyIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v1a3 3 0 0 0 4 2.8M16 6h4v1a3 3 0 0 1-4 2.8M12 14v4M8 20h8" />
    </svg>
  );
}

export function BookIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v14H5.5A1.5 1.5 0 0 0 4 19.5v-14ZM4 19.5A1.5 1.5 0 0 0 5.5 21H19v-3" />
    </svg>
  );
}

export function GlobeIcon({ className = "size-6" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 5.7 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.7-3.5-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

export function SparkIcon({ className = "size-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.5} className={className} {...base}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
  );
}

export function QuoteMark({ className = "size-16" }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden>
      <path d="M12 38c0-11 6-19 17-23l2 4c-6 3-9 7-9.5 11H27c3 0 5 2 5 5v8c0 3-2 5-5 5H17c-3 0-5-2-5-5v-5Zm25 0c0-11 6-19 17-23l2 4c-6 3-9 7-9.5 11H52c3 0 5 2 5 5v8c0 3-2 5-5 5H42c-3 0-5-2-5-5v-5Z" />
    </svg>
  );
}
