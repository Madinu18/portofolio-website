import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { readSite, validateSite, writeSite } from "@/lib/site-store";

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
    const site = await readSite();
    return NextResponse.json({ site });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read site settings.", detail: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  const body = await readJson(request);

  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  let site = null;

  try {
    site = validateSite(body);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  try {
    await writeSite(site);
    revalidatePath("/");

    return NextResponse.json({ site });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save site settings.", detail: error.message },
      { status: 500 }
    );
  }
}
