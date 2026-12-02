import { promises as fs } from "node:fs";
import path from "node:path";
import { contentFile, toWriteError } from "@/lib/content-paths";

const PROJECTS_FILE = contentFile("projects.json");

export const SECTION_KEYS = [
  "overview",
  "problem",
  "approach",
  "howItWorks",
  "results",
];

export const NODE_KINDS = [
  "client",
  "service",
  "data",
  "device",
  "input",
  "output",
];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function asString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function asStringList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => asString(item)).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

export async function readProjects() {
  const raw = await fs.readFile(PROJECTS_FILE, "utf8");
  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error("projects.json must contain an array of projects.");
  }

  return parsed;
}

export async function writeProjects(list) {
  if (!Array.isArray(list)) {
    throw new Error("writeProjects expects an array.");
  }

  const tempFile = `${PROJECTS_FILE}.${process.pid}.${Date.now()}.${Math.random()
    .toString(16)
    .slice(2)}.tmp`;
  const payload = `${JSON.stringify(list, null, 2)}\n`;

  try {
    await fs.mkdir(path.dirname(PROJECTS_FILE), { recursive: true });
    await fs.writeFile(tempFile, payload, "utf8");
    await fs.rename(tempFile, PROJECTS_FILE);
  } catch (error) {
    await fs.rm(tempFile, { force: true }).catch(() => {});
    throw toWriteError(error, "projects.json");
  }
}

export function validateProject(input, { projects = [], currentSlug = null } = {}) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      errors: ["Request body must be a project object."],
      project: null,
    };
  }

  const project = {
    slug: asString(input.slug).toLowerCase(),
    title: asString(input.title),
    tagline: asString(input.tagline),
    summary: asString(input.summary),
    year: asString(input.year),
    role: asString(input.role),
    tech: asStringList(input.tech),
    repo: asString(input.repo),
    cover: asString(input.cover),
    accent: asString(input.accent) || "#1bfd9c",
    sections: {},
    diagram: {
      title: "",
      caption: "",
      nodes: [],
      edges: [],
    },
  };

  if (!project.slug) {
    errors.push("Slug is required.");
  } else if (!SLUG_PATTERN.test(project.slug)) {
    errors.push(
      "Slug may only contain lowercase letters, numbers, and single hyphens."
    );
  } else {
    const conflict = projects.find(
      (item) => item.slug === project.slug && item.slug !== currentSlug
    );

    if (conflict) {
      errors.push(`Slug "${project.slug}" is already used by another project.`);
    }
  }

  const requiredText = [
    ["title", "Title"],
    ["tagline", "Tagline"],
    ["summary", "Summary"],
    ["year", "Year"],
    ["role", "Role"],
    ["repo", "Repository URL"],
    ["cover", "Cover image path"],
  ];

  requiredText.forEach(([key, label]) => {
    if (!project[key]) {
      errors.push(`${label} is required.`);
    }
  });

  if (!project.tech.length) {
    errors.push("At least one technology is required.");
  }

  const sectionsInput =
    input.sections && typeof input.sections === "object" ? input.sections : {};

  SECTION_KEYS.forEach((key) => {
    const value = asString(sectionsInput[key]);
    project.sections[key] = value;

    if (!value) {
      errors.push(`Section "${key}" is required.`);
    }
  });

  const diagramInput =
    input.diagram && typeof input.diagram === "object" ? input.diagram : {};

  project.diagram.title = asString(diagramInput.title);
  project.diagram.caption = asString(diagramInput.caption);

  if (!project.diagram.title) {
    errors.push("Diagram title is required.");
  }

  if (!project.diagram.caption) {
    errors.push("Diagram caption is required.");
  }

  const nodesInput = Array.isArray(diagramInput.nodes) ? diagramInput.nodes : [];
  const nodeIds = new Set();

  nodesInput.forEach((node, index) => {
    const item = node && typeof node === "object" ? node : {};
    const normalized = {
      id: asString(item.id),
      label: asString(item.label),
      kind: asString(item.kind),
    };

    if (!normalized.id) {
      errors.push(`Diagram node ${index + 1}: id is required.`);
    } else if (nodeIds.has(normalized.id)) {
      errors.push(`Diagram node ${index + 1}: id "${normalized.id}" is duplicated.`);
    } else {
      nodeIds.add(normalized.id);
    }

    if (!normalized.label) {
      errors.push(`Diagram node ${index + 1}: label is required.`);
    }

    if (!normalized.kind) {
      errors.push(`Diagram node ${index + 1}: kind is required.`);
    } else if (!NODE_KINDS.includes(normalized.kind)) {
      errors.push(
        `Diagram node ${index + 1}: kind must be one of ${NODE_KINDS.join(", ")}.`
      );
    }

    project.diagram.nodes.push(normalized);
  });

  if (!project.diagram.nodes.length) {
    errors.push("Diagram needs at least one node.");
  }

  const edgesInput = Array.isArray(diagramInput.edges) ? diagramInput.edges : [];

  edgesInput.forEach((edge, index) => {
    const item = edge && typeof edge === "object" ? edge : {};
    const normalized = {
      from: asString(item.from),
      to: asString(item.to),
      label: asString(item.label),
    };

    if (!normalized.from) {
      errors.push(`Diagram edge ${index + 1}: from is required.`);
    } else if (!nodeIds.has(normalized.from)) {
      errors.push(
        `Diagram edge ${index + 1}: from must match a node id ("${normalized.from}").`
      );
    }

    if (!normalized.to) {
      errors.push(`Diagram edge ${index + 1}: to is required.`);
    } else if (!nodeIds.has(normalized.to)) {
      errors.push(
        `Diagram edge ${index + 1}: to must match a node id ("${normalized.to}").`
      );
    }

    if (!normalized.label) {
      errors.push(`Diagram edge ${index + 1}: label is required.`);
    }

    project.diagram.edges.push(normalized);
  });

  return {
    valid: errors.length === 0,
    errors,
    project,
  };
}
