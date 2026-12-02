"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

const FEATURES = [
  "Manage project case studies and flow diagrams",
  "Update homepage profile, bio, and social links",
  "Changes go live immediately after saving",
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[78vh] items-center justify-center">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0e1311] shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#1bfd9c]/15 via-[#0e1311] to-[#0e1311] p-8 lg:flex lg:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1bfd9c]/10 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1bfd9c]/30 bg-[#1bfd9c]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1bfd9c]">
              Portfolio CMS
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight text-white">
              Manage your portfolio content with ease.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#ADB7BE]">
              Update projects and homepage copy without touching the codebase.
            </p>

            <ul className="mt-8 space-y-3">
              {FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-[#ADB7BE]"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1bfd9c]/15 text-[10px] font-bold text-[#1bfd9c]">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <p className="relative mt-8 text-xs text-[#ADB7BE]/60">
            Muhammad Adi Nurhidayat · Portfolio CMS
          </p>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1bfd9c]">
            Admin access
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#ADB7BE]">
            Enter the admin password to manage your portfolio content.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-white/90">
                Password
              </span>
              <span className="relative mt-2 block">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080b09] px-3.5 py-3 pr-12 text-sm text-white outline-none transition-colors placeholder:text-[#ADB7BE]/35 focus:border-[#1bfd9c]/70 focus:ring-2 focus:ring-[#1bfd9c]/10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#ADB7BE] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </span>
            </label>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-300"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#1bfd9c] px-5 py-3 text-sm font-bold text-[#07100b] transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex text-xs font-medium text-[#ADB7BE] transition-colors hover:text-white"
          >
            ← Back to site
          </Link>
        </div>
      </div>
    </main>
  );
}
