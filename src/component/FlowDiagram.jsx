"use client";

import React from "react";

const KIND_LABELS = {
  client: "Client",
  service: "Service",
  data: "Data",
  device: "Device",
  input: "Input",
  output: "Output",
};

const ArrowIcon = ({ color }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className="h-3.5 w-3.5 shrink-0"
    style={{ color }}
  >
    <path
      d="M3 10h12M11 6l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FlowDiagram = ({ diagram, accent = "#1bfd9c" }) => {
  if (!diagram || !diagram.nodes?.length) return null;

  const nodesById = Object.fromEntries(
    diagram.nodes.map((node) => [node.id, node])
  );

  return (
    <section
      aria-label={diagram.title}
      className="mt-14 rounded-2xl border bg-[var(--surface)] p-6 sm:p-8"
      style={{ borderColor: `${accent}33` }}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: accent }}
          >
            Diagram
          </p>
          <h2 className="mt-2 text-xl font-bold text-[var(--text)] sm:text-2xl">
            {diagram.title}
          </h2>
        </div>
        <div
          className="hidden h-px flex-1 sm:mx-6 sm:block"
          style={{
            background: `linear-gradient(to right, ${accent}66, transparent)`,
          }}
        />
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--body)]">
        {diagram.caption}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {diagram.nodes.map((node, index) => {
          const outgoing = (diagram.edges || []).filter(
            (edge) => edge.from === node.id
          );

          return (
            <div
              key={node.id}
              className="relative flex flex-col rounded-xl border p-4"
              style={{
                borderColor: `${accent}4d`,
                backgroundColor: `${accent}0d`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    borderColor: `${accent}66`,
                    color: accent,
                    backgroundColor: `${accent}14`,
                  }}
                >
                  {KIND_LABELS[node.kind] || node.kind}
                </span>
                <span
                  className="font-mono text-xs tabular-nums"
                  style={{ color: `${accent}99` }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-3 text-sm font-semibold leading-snug text-[var(--text)]">
                {node.label}
              </p>

              {outgoing.length > 0 && (
                <ul className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
                  {outgoing.map((edge) => {
                    const target = nodesById[edge.to];
                    return (
                      <li
                        key={`${edge.from}-${edge.to}-${edge.label}`}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--body)]"
                      >
                        <ArrowIcon color={accent} />
                        <span>
                          {edge.label}
                          {target ? (
                            <>
                              {" "}
                              <span className="text-[var(--text)]/75">
                                → {target.label}
                              </span>
                            </>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FlowDiagram;
