import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser, homeFor } from "@/lib/auth";
import type { SiteContent } from "@/lib/site/content";
import type { Locale } from "@/lib/site/locales";
import { UserIcon } from "./icons";
import { LangSwitcher } from "./lang-switcher";
import { MobileMenu } from "./mobile-menu";

// compact header buttons (the hero buttons on the page stay bigger)
const btnBase =
  "h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 font-inter text-[13px] leading-5 font-semibold whitespace-nowrap text-px-teal transition hover:brightness-95 active:scale-[0.98]";
// display is set per use: a base `inline-flex` would override `hidden` on the same element
const btnMint = `${btnBase} inline-flex bg-px-mint`;
const btnMist = `${btnBase} bg-[#e2eaea]`;

export function SiteHeader({ header, locale }: { header: SiteContent["header"]; locale: Locale }) {
  return (
    <header className="sticky top-0 z-30 border-b border-px-line/40 bg-px-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1224px] items-center justify-between gap-4 px-4 sm:px-6 xl:h-[76px] xl:px-0">
        <a href="#top" aria-label={header.homeAria} className="shrink-0">
          <Image src="/home/logo-dark.svg" alt="PrideX" width={124} height={32} priority className="h-7 w-auto" />
        </a>

        <nav aria-label={header.menuAria} className="hidden items-center gap-6 xl:flex">
          {header.nav.map((l, i) => (
            <a key={`${l.href}-${i}`} href={l.href} className="font-inter text-sm font-medium whitespace-nowrap text-[#8c95a1] transition hover:text-px-teal">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher locale={locale} label={header.languageAria} className={btnMist} />
          <a href="#programs" className={`${btnMist} hidden xl:inline-flex`}>{header.chooseProgram}</a>
          <Suspense fallback={<LoginButton label={header.login} />}>
            <AccountButton login={header.login} account={header.account} />
          </Suspense>
          <MobileMenu links={header.nav} openLabel={header.openMenu} closeLabel={header.closeMenu}>
            <a href="#programs" className={`${btnMist} inline-flex`}>{header.chooseProgram}</a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

function LoginButton({ href = "/login", label }: { href?: string; label: string }) {
  return (
    <Link href={href} aria-label={label} className={btnMint}>
      <UserIcon className="size-[18px]" />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}

async function AccountButton({ login, account }: { login: string; account: string }) {
  const user = await getCurrentUser();
  return user ? <LoginButton href={homeFor(user.role)} label={account} /> : <LoginButton label={login} />;
}
