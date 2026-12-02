"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SECTION_FIELDS = [
  { key: "overview", label: "Overview" },
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "howItWorks", label: "How it works" },
  { key: "results", label: "Results" },
];

const NODE_KINDS = [
  "client",
  "service",
  "data",
  "device",
  "input",
  "output",
];

const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/35 focus:border-[var(--accent)]/70/70 focus:ring-2 focus:ring-[var(--accent)]/10";

const EMPTY_NODE = { id: "", label: "", kind: "client" };
const EMPTY_EDGE = { from: "", to: "", label: "" };

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      {hint ? (
        <span className="mt-0.5 block text-xs text-[var(--body)]/70">{hint}</span>
      ) : null}
      {children}
    </label>
  );
}

function buildInitialState(project) {
  return {
    title: project?.title || "",
    slug: project?.slug || "",
    tagline: project?.tagline || "",
    summary: project?.summary || "",
    year: project?.year || "",
    role: project?.role || "",
    tech: Array.isArray(project?.tech) ? project.tech.join(", ") : "",
    repo: project?.repo || "",
    cover: project?.cover || "",
    accent: project?.accent || "var(--accent)",
    sections: Object.fromEntries(
      SECTION_FIELDS.map(({ key }) => [key, project?.sections?.[key] || ""])
    ),
    diagram: {
      title: project?.diagram?.title || "",
      caption: project?.diagram?.caption || "",
      nodes:
        project?.diagram?.nodes?.length > 0
          ? project.diagram.nodes.map((node) => ({ ...node }))
          : [{ ...EMPTY_NODE }],
      edges:
        project?.diagram?.edges?.length > 0
          ? project.diagram.edges.map((edge) => ({ ...edge }))
          : [{ ...EMPTY_EDGE }],
    },
  };
}

export default function ProjectForm({ initialProject = null }) {
  const router = useRouter();
  const isEditing = Boolean(initialProject);
  const [form, setForm] = useState(() => buildInitialState(initialProject));
  const [currentSlug, setCurrentSlug] = useState(initialProject?.slug || "");
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState(null);
  const [saving, setSaving] = useState(false);

  function updateField(key, value) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function updateSection(key, value) {
    setForm((previous) => ({
      ...previous,
      sections: { ...previous.sections, [key]: value },
    }));
  }

  function updateDiagram(key, value) {
    setForm((previous) => ({
      ...previous,
      diagram: { ...previous.diagram, [key]: value },
    }));
  }

  function updateDiagramItem(collection, index, key, value) {
    setForm((previous) => ({
      ...previous,
      diagram: {
        ...previous.diagram,
        [collection]: previous.diagram[collection].map((item, itemIndex) =>
          itemIndex === index ? { ...item, [key]: value } : item
        ),
      },
    }));
  }

  function addDiagramItem(collection, template) {
    setForm((previous) => ({
      ...previous,
      diagram: {
        ...previous.diagram,
        [collection]: [...previous.diagram[collection], { ...template }],
      },
    }));
  }

  function removeNode(index) {
    setForm((previous) => {
      const removed = previous.diagram.nodes[index];
      const nodes = previous.diagram.nodes.filter(
        (_node, itemIndex) => itemIndex !== index
      );
      const edges = removed?.id
        ? previous.diagram.edges.filter(
            (edge) => edge.from !== removed.id && edge.to !== removed.id
          )
        : previous.diagram.edges;

      return {
        ...previous,
        diagram: { ...previous.diagram, nodes, edges },
      };
    });
  }

  function removeEdge(index) {
    setForm((previous) => ({
      ...previous,
      diagram: {
        ...previous.diagram,
        edges: previous.diagram.edges.filter(
          (_edge, itemIndex) => itemIndex !== index
        ),
      },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setErrors([]);
    setSuccess(null);

    const payload = {
      ...form,
      tech: form.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      diagram: {
        ...form.diagram,
        nodes: form.diagram.nodes.filter(
          (node) => node.id.trim() || node.label.trim()
        ),
        edges: form.diagram.edges.filter(
          (edge) => edge.from.trim() || edge.to.trim() || edge.label.trim()
        ),
      },
    };

    const endpoint = isEditing
      ? `/api/projects/${encodeURIComponent(currentSlug)}`
      : "/api/projects";

    try {
      const response = await fetch(endpoint, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrors(
          Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors
            : [data.error || "Failed to save project."]
        );
        return;
      }

      const saved = data.project;
      setCurrentSlug(saved.slug);
      setForm((previous) => ({ ...previous, slug: saved.slug }));
      setSuccess({ slug: saved.slug, title: saved.title });
      router.refresh();
    } catch {
      setErrors(["Network error. Please try again."]);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      {success ? (
        <div
          role="status"
          className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 p-4 sm:p-5"
        >
          <p className="text-sm font-semibold text-[var(--accent)]">
            Project saved successfully.
          </p>
          <p className="mt-1 text-sm text-[var(--body)]">
            &ldquo;{success.title}&rdquo; is now live at{" "}
            <span className="font-mono text-[var(--body)]">
              /projects/{success.slug}
            </span>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/admin"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              ← Back to admin
            </Link>
            <Link
              href={`/projects/${success.slug}`}
              target="_blank"
              className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--body)] transition-colors hover:border-[var(--border)] hover:text-[var(--text)]"
            >
              View article ↗
            </Link>
          </div>
        </div>
      ) : null}

      {errors.length > 0 ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4"
        >
          <p className="text-sm font-semibold text-red-300">
            Please fix the following:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-200">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <h2 className="text-lg font-bold text-[var(--text)]">Basics</h2>
        <p className="mt-1 text-sm text-[var(--body)]">
          Identity and summary used on cards, metadata, and the article header.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Title">
            <input
              type="text"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              required
              className={INPUT_CLASS}
              placeholder="Real-Time Chat Website"
            />
          </Field>

          <Field label="Slug" hint="Used in /projects/<slug>">
            <input
              type="text"
              value={form.slug}
              onChange={(event) => updateField("slug", event.target.value)}
              required
              className={`${INPUT_CLASS} font-mono`}
              placeholder="real-time-chat-website"
            />
          </Field>

          <Field label="Year">
            <input
              type="text"
              value={form.year}
              onChange={(event) => updateField("year", event.target.value)}
              required
              className={INPUT_CLASS}
              placeholder="2024"
            />
          </Field>

          <Field label="Role">
            <input
              type="text"
              value={form.role}
              onChange={(event) => updateField("role", event.target.value)}
              required
              className={INPUT_CLASS}
              placeholder="Full-stack developer"
            />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Tagline">
              <input
                type="text"
                value={form.tagline}
                onChange={(event) => updateField("tagline", event.target.value)}
                required
                className={INPUT_CLASS}
                placeholder="A short one-line description."
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Summary">
              <textarea
                value={form.summary}
                onChange={(event) => updateField("summary", event.target.value)}
                required
                rows={3}
                className={`${INPUT_CLASS} resize-y`}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Tech"
              hint="Comma separated, e.g. Next.js, React, Tailwind CSS"
            >
              <input
                type="text"
                value={form.tech}
                onChange={(event) => updateField("tech", event.target.value)}
                required
                className={INPUT_CLASS}
                placeholder="Next.js, React, Tailwind CSS"
              />
            </Field>
          </div>

          <Field label="Repository URL">
            <input
              type="url"
              value={form.repo}
              onChange={(event) => updateField("repo", event.target.value)}
              required
              className={INPUT_CLASS}
              placeholder="https://github.com/..."
            />
          </Field>

          <Field label="Cover image path" hint="Relative to /public">
            <input
              type="text"
              value={form.cover}
              onChange={(event) => updateField("cover", event.target.value)}
              required
              className={INPUT_CLASS}
              placeholder="/projects/example.jpg"
            />
          </Field>

          <Field label="Accent color" hint="Any CSS color value">
            <div className="mt-2 flex items-center gap-3">
              <input
                type="color"
                value={/^#[0-9a-fA-F]{6}$/.test(form.accent) ? form.accent : "var(--accent)"}
                onChange={(event) => updateField("accent", event.target.value)}
                className="h-10 w-12 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg)] p-1"
              />
              <input
                type="text"
                value={form.accent}
                onChange={(event) => updateField("accent", event.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]/70"
                placeholder="var(--accent)"
              />
            </div>
          </Field>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <h2 className="text-lg font-bold text-[var(--text)]">Sections</h2>
        <p className="mt-1 text-sm text-[var(--body)]">
          The five article sections shown on the project page.
        </p>

        <div className="mt-5 space-y-4">
          {SECTION_FIELDS.map(({ key, label }) => (
            <Field key={key} label={label}>
              <textarea
                value={form.sections[key]}
                onChange={(event) => updateSection(key, event.target.value)}
                required
                rows={5}
                className={`${INPUT_CLASS} resize-y`}
              />
            </Field>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <h2 className="text-lg font-bold text-[var(--text)]">Flow diagram</h2>
        <p className="mt-1 text-sm text-[var(--body)]">
          Nodes are rendered as cards; edges describe the outgoing steps from
          each node.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Diagram title">
            <input
              type="text"
              value={form.diagram.title}
              onChange={(event) =>
                updateDiagram("title", event.target.value)
              }
              required
              className={INPUT_CLASS}
              placeholder="Message flow"
            />
          </Field>

          <Field label="Diagram caption">
            <input
              type="text"
              value={form.diagram.caption}
              onChange={(event) =>
                updateDiagram("caption", event.target.value)
              }
              required
              className={INPUT_CLASS}
              placeholder="A short description of the flow."
            />
          </Field>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--body)]">
              Nodes
            </h3>
            <button
              type="button"
              onClick={() => addDiagramItem("nodes", EMPTY_NODE)}
              className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
            >
              + Add node
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {form.diagram.nodes.map((node, index) => (
              <div
                key={`node-${index}`}
                className="grid gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 sm:grid-cols-[1fr,1.5fr,0.9fr,auto]"
              >
                <input
                  type="text"
                  value={node.id}
                  onChange={(event) =>
                    updateDiagramItem("nodes", index, "id", event.target.value)
                  }
                  aria-label={`Node ${index + 1} id`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                  placeholder="id"
                />
                <input
                  type="text"
                  value={node.label}
                  onChange={(event) =>
                    updateDiagramItem(
                      "nodes",
                      index,
                      "label",
                      event.target.value
                    )
                  }
                  aria-label={`Node ${index + 1} label`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                  placeholder="Label"
                />
                <select
                  value={node.kind}
                  onChange={(event) =>
                    updateDiagramItem("nodes", index, "kind", event.target.value)
                  }
                  aria-label={`Node ${index + 1} kind`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                >
                  {NODE_KINDS.map((kind) => (
                    <option key={kind} value={kind}>
                      {kind}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeNode(index)}
                  className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/10"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--body)]">
              Edges
            </h3>
            <button
              type="button"
              onClick={() => addDiagramItem("edges", EMPTY_EDGE)}
              className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
            >
              + Add edge
            </button>
          </div>

          <datalist id="diagram-node-ids">
            {form.diagram.nodes
              .filter((node) => node.id.trim())
              .map((node) => (
                <option key={node.id} value={node.id}>
                  {node.label || node.id}
                </option>
              ))}
          </datalist>

          <div className="mt-3 space-y-2">
            {form.diagram.edges.map((edge, index) => (
              <div
                key={`edge-${index}`}
                className="grid gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 sm:grid-cols-[1fr,1fr,1.5fr,auto]"
              >
                <input
                  type="text"
                  list="diagram-node-ids"
                  value={edge.from}
                  onChange={(event) =>
                    updateDiagramItem("edges", index, "from", event.target.value)
                  }
                  aria-label={`Edge ${index + 1} from`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                  placeholder="from node id"
                />
                <input
                  type="text"
                  list="diagram-node-ids"
                  value={edge.to}
                  onChange={(event) =>
                    updateDiagramItem("edges", index, "to", event.target.value)
                  }
                  aria-label={`Edge ${index + 1} to`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                  placeholder="to node id"
                />
                <input
                  type="text"
                  value={edge.label}
                  onChange={(event) =>
                    updateDiagramItem(
                      "edges",
                      index,
                      "label",
                      event.target.value
                    )
                  }
                  aria-label={`Edge ${index + 1} label`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]/70"
                  placeholder="Label"
                />
                <button
                  type="button"
                  onClick={() => removeEdge(index)}
                  className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/10"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky bottom-3 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 backdrop-blur">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving…" : isEditing ? "Save changes" : "Create project"}
        </button>
        <Link
          href="/admin"
          className="rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--body)] transition-colors hover:border-[var(--border)] hover:text-[var(--text)]"
        >
          Cancel
        </Link>
        <p className="text-xs text-[var(--body)]/70">
          Changes are published immediately.
        </p>
      </div>
    </form>
  );
}
