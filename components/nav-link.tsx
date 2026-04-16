"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNavItem({
  href,
  label,
  iconPath,
  badge,
  exact = false,
}: {
  href: string;
  label: string;
  iconPath: string;
  badge?: string;
  exact?: boolean;
}) {
  const pathname = usePathname();
  const active = exact
    ? pathname === href
    : pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={
        "flex items-center gap-2.5 px-2.5 py-2 rounded-lg " +
        (active
          ? "bg-white/10 text-white font-medium"
          : "text-ink-300 hover:bg-white/5 hover:text-white")
      }
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d={iconPath} />
      </svg>
      <span className="flex-1 truncate">{label}</span>
      {badge && (
        <span className="text-[10px] bg-rose-500 text-white rounded-full px-1.5 py-0.5 font-semibold">
          {badge}
        </span>
      )}
    </Link>
  );
}
