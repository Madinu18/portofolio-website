"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-white/10 bg-[#080b09] px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-[#ADB7BE]/35 focus:border-[#1bfd9c]/70 focus:ring-2 focus:ring-[#1bfd9c]/10";

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-white/90">{label}</span>
      {hint ? (
        <span className="mt-0.5 block text-xs text-[#ADB7BE]/70">{hint}</span>
      ) : null}
      {children}
    </label>
  );
}

function FormSection({ title, description, children }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0e1311] p-5 sm:p-7">
      <div>
        <h2 className="text-lg font-bold text-white">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#ADB7BE]">{description}</p>
      </div>
      <div className="mt-5">{children}</div>
    </section>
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
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <FormSection
        title="Identity"
        description="The name, roles, and photo shown in the hero section."
      >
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

          <div className="sm:col-span-2">
            <Field
              label="Roles"
              hint="Separate with commas. Shown as the typing animation."
            >
              <input
                className={INPUT_CLASS}
                value={form.roles}
                onChange={update("roles")}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Photo path"
              hint="Example: /img/profile-website.png"
            >
              <input
                className={`${INPUT_CLASS} font-mono`}
                value={form.photo}
                onChange={update("photo")}
                required
              />
            </Field>
          </div>
        </div>
      </FormSection>

      <FormSection
        title="About"
        description="Short copy used by the hero and page metadata."
      >
        <div className="space-y-5">
          <Field
            label="Tagline"
            hint="One short professional line shown under the name."
          >
            <textarea
              className={`${INPUT_CLASS} min-h-[90px] resize-y`}
              value={form.tagline}
              onChange={update("tagline")}
            />
          </Field>

          <Field
            label="Bio"
            hint="Plain text. Use a blank line to start a new paragraph."
          >
            <textarea
              className={`${INPUT_CLASS} min-h-[160px] resize-y`}
              value={form.bio}
              onChange={update("bio")}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Links & contact"
        description="Social profiles and the WhatsApp number used by the contact modal."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="LinkedIn URL">
            <input
              className={INPUT_CLASS}
              value={form.linkedin}
              onChange={update("linkedin")}
            />
          </Field>

          <Field label="GitHub URL">
            <input
              className={INPUT_CLASS}
              value={form.github}
              onChange={update("github")}
            />
          </Field>

          <div className="sm:col-span-2">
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
          </div>
        </div>
      </FormSection>

      <div className="sticky bottom-3 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#0e1311]/95 p-3 backdrop-blur">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#1bfd9c] px-5 py-2.5 text-sm font-bold text-[#07100b] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-[#ADB7BE] transition-colors hover:border-white/30 hover:text-white"
        >
          View homepage ↗
        </a>

        {status ? (
          <p
            className={`rounded-full border px-3.5 py-2 text-xs font-medium ${
              status.type === "success"
                ? "border-[#1bfd9c]/30 bg-[#1bfd9c]/10 text-[#1bfd9c]"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {status.message}
          </p>
        ) : (
          <p className="text-xs text-[#ADB7BE]/70">
            Changes are published immediately.
          </p>
        )}
      </div>
    </form>
  );
}
