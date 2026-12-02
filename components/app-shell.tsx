import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Logo } from "@/components/logo";
import { MobileNav, NavLinks, type NavItem } from "@/components/nav-links";
import { NavCountersProvider } from "@/components/nav-counters";
import { Avatar, Skeleton } from "@/components/ui";
import { Icon } from "@/components/icons";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/(auth)/actions";

const roleLabel = { STUDENT: "Студент", ADMIN: "Администратор", SUPPORT: "Техподдержка" } as const;

export function AppShell({
  nav,
  areaLabel,
  homeHref,
  counters = false,
  children,
}: {
  nav: NavItem[];
  areaLabel?: string;
  homeHref: string;
  /** Show badges with pending-item counts next to menu items. */
  counters?: boolean;
  children: ReactNode;
}) {
  const brand = (
    <Link href={homeHref} className="flex items-center gap-2">
      <Logo />
      {areaLabel && <span className="rounded-md bg-gradient-to-r from-brand-100 to-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-800 uppercase">{areaLabel}</span>}
    </Link>
  );
  const userBox = (
    <Suspense fallback={<Skeleton className="h-12" />}>
      <UserBox />
    </Suspense>
  );
  return (
    <NavCountersProvider enabled={counters}>
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="no-print sticky top-0 hidden h-screen flex-col border-r border-white/70 bg-white/75 px-4 py-5 shadow-soft backdrop-blur-xl lg:flex">
        <div className="mb-6 px-1">{brand}</div>
        <div className="flex-1 overflow-y-auto">
          <NavLinks items={nav} />
        </div>
        <div className="border-t border-slate-100 pt-3">{userBox}</div>
      </aside>
      <MobileNav items={nav} header={brand} footer={userBox} />
      <main className="min-w-0 px-4 pt-5 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-6 lg:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
    </NavCountersProvider>
  );
}

async function UserBox() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="space-y-2">
      <Link
        href="/learn/settings"
        title="Настройки профиля"
        className="group flex items-center gap-3 rounded-xl px-1 py-1 transition-colors hover:bg-white hover:shadow-soft"
      >
        <Avatar name={user.name} src={user.avatarUrl} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-brand-800">{user.name}</p>
          <p className="truncate text-xs text-slate-500">{roleLabel[user.role]}</p>
        </div>
        <Icon name="settings" className="size-4 shrink-0 text-slate-400 group-hover:text-slate-600" />
      </Link>
      <div className="flex flex-wrap gap-1">
        {user.role === "ADMIN" && (
          <>
            <Link href="/admin" className="btn-ghost btn-sm">Админка</Link>
            <Link href="/support" className="btn-ghost btn-sm">Поддержка</Link>
            <Link href="/learn" className="btn-ghost btn-sm">Обучение</Link>
          </>
        )}
        {user.role === "SUPPORT" && (
          <Link href="/support" className="btn-ghost btn-sm">Поддержка</Link>
        )}
        <form action={logout}>
          <button className="btn-ghost btn-sm text-slate-900 hover:bg-slate-100">
            <Icon name="logout" className="size-4" /> Выйти
          </button>
        </form>
      </div>
    </div>
  );
}
