import fs from "fs/promises";
import path from "path";

const FILE = path.join(process.cwd(), "data", "comments.json");

export type StoredComment = {
  id: string;
  slug: string;
  text: string;
  authorName: string;
  /** Daxili istinad — UI-da göstərilmir */
  authorEmail?: string;
  authorImage?: string;
  userId: string;
  createdAt: string;
};

async function readAll(): Promise<Record<string, StoredComment[]>> {
  try {
    const raw = await fs.readFile(FILE, "utf-8");
    return JSON.parse(raw) as Record<string, StoredComment[]>;
  } catch {
    return {};
  }
}

export async function getComments(slug: string): Promise<StoredComment[]> {
  const all = await readAll();
  return all[slug] ?? [];
}

export async function addComment(
  slug: string,
  data: Omit<StoredComment, "id" | "slug" | "createdAt">
): Promise<StoredComment> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const all = await readAll();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const full: StoredComment = { ...data, id, slug, createdAt };
  if (!all[slug]) all[slug] = [];
  all[slug].unshift(full);
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), "utf-8");
  return full;
}
