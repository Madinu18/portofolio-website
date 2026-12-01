import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  readProjects,
  validateProject,
  writeProjects,
} from "@/lib/projects-store";

export const dynamic = "force-dynamic";

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function GET(_request, { params }) {
  try {
    const projects = await readProjects();
    const project = projects.find((item) => item.slug === params.slug);

    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read project.", detail: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const body = await readJson(request);

  if (!body) {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  try {
    const projects = await readProjects();
    const index = projects.findIndex((item) => item.slug === params.slug);

    if (index === -1) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const { valid, errors, project } = validateProject(body, {
      projects,
      currentSlug: params.slug,
    });

    if (!valid) {
      return NextResponse.json(
        { error: "Validation failed.", errors },
        { status: 400 }
      );
    }

    projects[index] = project;
    await writeProjects(projects);

    revalidatePath("/");
    revalidatePath(`/projects/${params.slug}`);
    if (project.slug !== params.slug) {
      revalidatePath(`/projects/${project.slug}`);
    }

    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update project.", detail: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const projects = await readProjects();
    const index = projects.findIndex((item) => item.slug === params.slug);

    if (index === -1) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const [removed] = projects.splice(index, 1);
    await writeProjects(projects);

    revalidatePath("/");
    revalidatePath(`/projects/${removed.slug}`);

    return NextResponse.json({ ok: true, project: removed });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete project.", detail: error.message },
      { status: 500 }
    );
  }
}
