import fs from "fs/promises";
import path from "path";
import type { SiteContent } from "@/types/content";

const CONTENT_FILE = path.join(process.cwd(), "data", "content.json");

export async function getContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_FILE, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

export async function saveContent(content: SiteContent): Promise<void> {
  await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), "utf-8");
}
