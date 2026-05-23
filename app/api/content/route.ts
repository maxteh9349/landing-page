import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getContent, saveContent } from "@/lib/content";
import { revalidatePath } from "next/cache";
import type { SiteContent } from "@/types/content";

async function isAuthed(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session")?.value;
  return session === process.env.ADMIN_TOKEN;
}

export async function GET() {
  const content = await getContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<SiteContent>;
  const current = await getContent();
  const updated = { ...current, ...body } as SiteContent;

  await saveContent(updated);
  revalidatePath("/");

  return NextResponse.json({ ok: true });
}
