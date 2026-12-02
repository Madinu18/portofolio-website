"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "@/component/ThemeToggle";

const NAV_LINK =
  "rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm";

function navClass(isActive) {
  return `${NAV_LINK} ${
    isActive
      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
      : "text-[var(--body)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
  }`;
}

export default function AdminNav() {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return null;
  }

  const projectsActive =
    pathname === "/admin" || pathname.startsWith("/admin/projects");
  const homepageActive = pathname.startsWith("/admin/site");

  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:flex-row sm:items-center sm:justify-between">
      <Link href="/admin" className="flex items-center gap-3 px-1.5 py-1">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-sm font-black text-[var(--accent)]">
          AN
        </span>
        <span>
          <span className="block text-sm font-semibold text-[var(--text)]">
            Portfolio CMS
          </span>
          <span className="block text-[11px] text-[var(--body)]/70">
            Content dashboard
          </span>
        </span>
      </Link>

      <nav className="flex flex-wrap items-center gap-1.5">
        <Link href="/admin" className={navClass(projectsActive)}>
          Projects
        </Link>
        <Link href="/admin/site" className={navClass(homepageActive)}>
          Homepage
        </Link>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={`${NAV_LINK} text-[var(--body)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]`}
        >
          View site ↗
        </Link>
        <ThemeToggle />
        <LogoutButton />
      </nav>
    </header>
  );
}
