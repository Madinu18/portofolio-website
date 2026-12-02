"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

const NAV_LINK =
  "rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm";

function navClass(isActive) {
  return `${NAV_LINK} ${
    isActive
      ? "bg-[#1bfd9c] text-[#07100b]"
      : "text-[#ADB7BE] hover:bg-white/5 hover:text-white"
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
    <header className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0e1311]/80 p-3 shadow-[0_18px_60px_-35px_rgba(0,0,0,0.9)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <Link href="/admin" className="flex items-center gap-3 px-1.5 py-1">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1bfd9c]/30 bg-[#1bfd9c]/10 text-sm font-black text-[#1bfd9c]">
          AN
        </span>
        <span>
          <span className="block text-sm font-semibold text-white">
            Portfolio CMS
          </span>
          <span className="block text-[11px] text-[#ADB7BE]/70">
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
          className={`${NAV_LINK} text-[#ADB7BE] hover:bg-white/5 hover:text-white`}
        >
          View site ↗
        </Link>
        <LogoutButton />
      </nav>
    </header>
  );
}
