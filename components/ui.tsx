"use client";

import type { ReactNode } from "react";

export function PageHeader({
  breadcrumb,
  title,
  desc,
  actions,
}: {
  breadcrumb: ReactNode;
  title: ReactNode;
  desc?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
      <div>
        <div className="text-xs text-ink-500 mb-1">{breadcrumb}</div>
        <h1 className="text-2xl font-bold text-ink-900">{title}</h1>
        {desc && <p className="text-sm text-ink-500 mt-1">{desc}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({
  title,
  desc,
  action,
  children,
  className = "",
  padded = true,
}: {
  title?: string;
  desc?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={`bg-white rounded-xl border border-ink-200/80 shadow-card ${
        padded ? "p-5" : ""
      } ${className}`}
    >
      {(title || action) && (
        <div
          className={`flex items-center justify-between ${
            padded ? "mb-4" : "px-5 pt-5 pb-3"
          }`}
        >
          <div>
            {title && <div className="text-sm font-semibold text-ink-900">{title}</div>}
            {desc && <div className="text-xs text-ink-500 mt-0.5">{desc}</div>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

type Tone = "brand" | "sky" | "amber" | "rose" | "violet" | "ink";

export function Badge({
  tone = "ink",
  dot,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  children: ReactNode;
}) {
  const cls: Record<Tone, string> = {
    brand: "text-brand-700 bg-brand-50",
    sky: "text-sky-700 bg-sky-50",
    amber: "text-amber-700 bg-amber-50",
    rose: "text-rose-700 bg-rose-50",
    violet: "text-violet-700 bg-violet-50",
    ink: "text-ink-600 bg-ink-100",
  };
  const dotCls: Record<Tone, string> = {
    brand: "bg-brand-500",
    sky: "bg-sky-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    violet: "bg-violet-500",
    ink: "bg-ink-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${cls[tone]}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotCls[tone]}`} />}
      {children}
    </span>
  );
}

export function TagChip({ tone = "ink", children }: { tone?: Tone; children: ReactNode }) {
  const cls: Record<Tone, string> = {
    brand: "text-brand-700 bg-brand-50",
    sky: "text-sky-700 bg-sky-50",
    amber: "text-amber-700 bg-amber-50",
    rose: "text-rose-700 bg-rose-50",
    violet: "text-violet-700 bg-violet-50",
    ink: "text-ink-600 bg-ink-100",
  };
  return (
    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${cls[tone]}`}>
      {children}
    </span>
  );
}

export function KpiCard({
  label,
  tag,
  tagTone = "ink",
  value,
  subValue,
  delta,
  deltaTone,
  children,
}: {
  label: string;
  tag?: string;
  tagTone?: Tone;
  value: string;
  subValue?: string;
  delta?: string;
  deltaTone?: "up" | "down" | "warn";
  children?: ReactNode;
}) {
  const deltaCls =
    deltaTone === "up"
      ? "text-brand-600"
      : deltaTone === "down"
      ? "text-rose-500"
      : "text-amber-600";
  return (
    <div className="bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-ink-500">{label}</div>
        {tag && <TagChip tone={tagTone}>{tag}</TagChip>}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-2xl font-bold text-ink-900 tabular-nums">{value}</div>
        {subValue && <div className="text-xs text-ink-500">{subValue}</div>}
        {delta && <div className={`text-xs font-medium ${deltaCls}`}>{delta}</div>}
      </div>
      {children}
    </div>
  );
}

export function Button({
  variant = "secondary",
  size = "md",
  children,
  icon,
  onClick,
  disabled,
  type = "button",
}: {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md";
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}) {
  const v = {
    primary: "bg-rose-500 hover:bg-rose-600 text-white shadow-sm",
    secondary: "bg-white border border-ink-200 hover:border-ink-300 text-ink-700",
    danger: "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200",
    ghost: "text-ink-600 hover:bg-ink-100",
  }[variant];
  const s = size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-sm";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-lg font-medium ${v} ${s} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {icon}
      {children}
    </button>
  );
}

export function FilterBar({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      {children}
    </div>
  );
}

export function SegmentedTabs({
  options,
  active,
  onChange,
}: {
  options: string[];
  active: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-ink-200 bg-white p-0.5 text-sm max-w-full overflow-x-auto scroll-hide">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange?.(o)}
          className={
            "px-3 py-1.5 rounded-md whitespace-nowrap " +
            (o === active
              ? "bg-ink-100 text-ink-800 font-medium"
              : "text-ink-500 hover:text-ink-800")
          }
        >
          {o}
        </button>
      ))}
    </div>
  );
}
