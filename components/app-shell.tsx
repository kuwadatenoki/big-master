"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type NavItem = {
  href: string;
  label: string;
  iconPath: string;
  badge?: string;
  exact?: boolean;
};
export type NavSection = { title: string; items: NavItem[] };

function UserMenu({ name, sub, brandBg }: { name: string; sub: string; brandBg: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="p-3 border-t border-white/5 shrink-0 relative">
      {open && (
        <div className="absolute bottom-full left-3 right-3 mb-2 bg-white rounded-lg shadow-pop border border-ink-200 py-1 text-sm overflow-hidden">
          <button className="w-full flex items-center gap-2.5 px-3 py-2 text-ink-700 hover:bg-ink-50 text-left">
            <svg className="w-4 h-4 text-ink-500" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2" />
            </svg>
            プロフィール
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 text-ink-700 hover:bg-ink-50 text-left">
            <svg className="w-4 h-4 text-ink-500" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
            アカウント設定
          </button>
          <div className="border-t border-ink-100 my-1" />
          <Link href="/" onClick={() => setOpen(false)} className="w-full flex items-center gap-2.5 px-3 py-2 text-rose-600 hover:bg-rose-50">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <path d="M16 17l5-5-5-5M21 12H9" />
            </svg>
            ログアウト
          </Link>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-white text-sm ${brandBg}`}>
          {name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="text-sm text-white truncate">{name}</div>
          <div className="text-[11px] text-ink-400 truncate">{sub}</div>
        </div>
        <svg
          className={`w-4 h-4 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 15l6-6 6 6" />
        </svg>
      </button>
    </div>
  );
}

export type ShellConfig = {
  brandTag: string;
  brandColor: "rose" | "brand" | "sky";
  nav: NavSection[];
  user: { name: string; sub: string };
  search: string;
  primary?: { label: string };
};

const brandBg = {
  rose: "bg-rose-500",
  brand: "bg-brand-500",
  sky: "bg-sky-500",
};
const brandBtn = {
  rose: "bg-rose-500 hover:bg-rose-600",
  brand: "bg-brand-500 hover:bg-brand-600",
  sky: "bg-sky-500 hover:bg-sky-600",
};

export function AppShell({
  config,
  children,
}: {
  config: ShellConfig;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when drawer open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <div className="flex min-h-screen">
      {/* Backdrop (mobile only) */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-ink-900/50 z-30"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={
          "fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 bg-ink-900 text-ink-100 flex flex-col transition-transform duration-200 lg:translate-x-0 " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="h-16 flex items-center px-5 border-b border-white/5 shrink-0">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2.5 ${brandBg[config.brandColor]}`}>
            <span className="font-bold text-white">B</span>
          </div>
          <div className="leading-tight flex-1">
            <div className="font-semibold text-white">Bloxy</div>
            <div className="text-[10px] text-ink-400 tracking-wider">{config.brandTag}</div>
          </div>
          <button
            className="lg:hidden text-ink-400 hover:text-white p-1"
            onClick={() => setOpen(false)}
            aria-label="メニューを閉じる"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scroll-hide py-4 px-3 space-y-6 text-sm">
          {config.nav.map((section) => (
            <div key={section.title}>
              <div className="px-2 mb-2 text-[11px] font-semibold text-ink-400 tracking-wider">
                {section.title}
              </div>
              {section.items.map((item) => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      "flex items-center gap-2.5 px-2.5 py-2 rounded-lg " +
                      (active
                        ? "bg-white/10 text-white font-medium"
                        : "text-ink-300 hover:bg-white/5 hover:text-white")
                    }
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d={item.iconPath} />
                    </svg>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className={`text-[10px] text-white rounded-full px-1.5 py-0.5 font-semibold ${brandBg[config.brandColor]}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <UserMenu
          name={config.user.name}
          sub={config.user.sub}
          brandBg={brandBg[config.brandColor]}
        />
      </aside>

      {/* Main */}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-ink-200/80 flex items-center px-4 sm:px-6 gap-2 sm:gap-4 shrink-0">
          <button
            className="lg:hidden p-2 -ml-2 rounded-lg text-ink-600 hover:bg-ink-100"
            onClick={() => setOpen(true)}
            aria-label="メニューを開く"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="relative flex-1 max-w-md hidden sm:block">
            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M21 21l-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder={config.search}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-ink-50 border border-ink-200/80 text-sm focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
            />
          </div>

          {/* Mobile brand */}
          <div className="sm:hidden flex items-center gap-2 flex-1 min-w-0">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${brandBg[config.brandColor]}`}>
              <span className="font-bold text-white text-sm">B</span>
            </div>
            <div className="font-semibold text-ink-900 truncate">Bloxy</div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button className="sm:hidden p-2 rounded-lg text-ink-500 hover:bg-ink-100" aria-label="検索">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M21 21l-4.3-4.3" />
              </svg>
            </button>
            <button className="p-2 rounded-lg text-ink-500 hover:bg-ink-100" aria-label="通知">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" />
              </svg>
            </button>
            {config.primary && (
              <button className={`inline-flex items-center gap-1.5 text-white text-sm font-medium px-3 sm:px-3.5 py-2 rounded-lg shadow-sm ${brandBtn[config.brandColor]}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                <span className="hidden sm:inline">{config.primary.label}</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
