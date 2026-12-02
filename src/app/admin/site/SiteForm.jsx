"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const INPUT_CLASS =
  "mt-2 w-full rounded-lg border border-white/10 bg-[#191A19] px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-[#ADB7BE]/40 focus:border-[#1bfd9c]";

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-white">{label}</span>
      {hint ? (
        <span className="mt-0.5 block text-xs text-[#ADB7BE]/70">{hint}</span>
      ) : null}
      {children}
    </label>
  );
}

export default function SiteForm({ site }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: site?.name || "",
    greeting: site?.greeting || "",
    tagline: site?.tagline || "",
    roles: Array.isArray(site?.roles) ? site.roles.join(", ") : "",
    bio: site?.bio || "",
    photo: site?.photo || "",
    linkedin: site?.linkedin || "",
    github: site?.github || "",
    whatsapp: site?.whatsapp || "",
  });
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus(null);

    const payload = {
      ...form,
      roles: form.roles
        .split(",")
        .map((role) => role.trim())
        .filter(Boolean),
    };

    try {
      const response = await fetch("/api/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save.");
      }

      setStatus({ type: "success", message: "Saved. The homepage is updated." });
      router.refresh();
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input
            className={INPUT_CLASS}
            value={form.name}
            onChange={update("name")}
            required
          />
        </Field>

        <Field label="Greeting" hint="Small label above the name.">
          <input
            className={INPUT_CLASS}
            value={form.greeting}
            onChange={update("greeting")}
            required
          />
        </Field>
      </div>

      <Field label="Roles" hint="Separate with commas. Shown as the typing animation.">
        <input
          className={INPUT_CLASS}
          value={form.roles}
          onChange={update("roles")}
        />
      </Field>

      <Field
        label="Tagline"
        hint="One short professional line shown under the name."
      >
        <textarea
          className={`${INPUT_CLASS} min-h-[90px]`}
          value={form.tagline}
          onChange={update("tagline")}
        />
      </Field>

      <Field label="Bio" hint="Plain text. Use a blank line to start a new paragraph.">
        <textarea
          className={`${INPUT_CLASS} min-h-[160px]`}
          value={form.bio}
          onChange={update("bio")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Photo path" hint="Example: /img/profile-website.png">
          <input
            className={INPUT_CLASS}
            value={form.photo}
            onChange={update("photo")}
            required
          />
        </Field>

        <Field label="LinkedIn URL">
          <input
            className={INPUT_CLASS}
            value={form.linkedin}
            onChange={update("linkedin")}
          />
        </Field>
      </div>

      <Field label="GitHub URL">
        <input
          className={INPUT_CLASS}
          value={form.github}
          onChange={update("github")}
        />
      </Field>

      <Field
        label="WhatsApp number"
        hint="Digits with country code, e.g. 6282263036914. Used by the Contact Me button."
      >
        <input
          className={INPUT_CLASS}
          value={form.whatsapp}
          onChange={update("whatsapp")}
        />
      </Field>

      {status ? (
        <p
          className={`rounded-lg border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-[#1bfd9c]/40 bg-[#1bfd9c]/10 text-[#1bfd9c]"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {status.message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#1bfd9c] px-5 py-2.5 text-sm font-semibold text-[#191A19] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-[#ADB7BE] transition-colors hover:border-white/40 hover:text-white"
        >
          View homepage
        </a>
      </div>
    </form>
  );
}
