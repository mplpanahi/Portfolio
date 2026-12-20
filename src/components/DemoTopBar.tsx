"use client";

import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function DemoTopBar({
  title,
  badge,
  note,
}: {
  title: string;
  badge: string;
  note?: string;
}) {
  return (
    <div className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/#work"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to Portfolio</span>
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate text-sm font-bold">{title}</span>
            <span className="hidden rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)] sm:inline-flex">
              {badge}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {note && (
            <span className="hidden items-center gap-1 text-[11px] text-[var(--text-muted)] lg:inline-flex">
              <Info className="h-3.5 w-3.5" />
              {note}
            </span>
          )}
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
