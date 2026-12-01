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

export async function GET() {
  try {
    const projects = await readProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read projects.", detail: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const body = await readJson(request);

  if (!body) {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  try {
    const projects = await readProjects();
    const { valid, errors, project } = validateProject(body, { projects });

    if (!valid) {
      return NextResponse.json(
        { error: "Validation failed.", errors },
        { status: 400 }
      );
    }

    projects.push(project);
    await writeProjects(projects);

    revalidatePath("/");
    revalidatePath(`/projects/${project.slug}`);

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create project.", detail: error.message },
      { status: 500 }
    );
  }
}
