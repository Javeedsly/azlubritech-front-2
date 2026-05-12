import { addComment, getComments } from "@/lib/comments-store";
import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "slug tələb olunur" }, { status: 400 });
  }
  const comments = await getComments(slug);
  return NextResponse.json({ comments });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON gözlənilir" }, { status: 400 });
  }

  const b = body as Record<string, unknown>;
  const slug = typeof b.slug === "string" ? b.slug : "";
  const text = typeof b.text === "string" ? b.text : "";
  const authorName = typeof b.authorName === "string" ? b.authorName.trim() : "";
  const authorEmail = typeof b.authorEmail === "string" ? b.authorEmail.trim().toLowerCase() : "";

  if (!slug || !text.trim()) {
    return NextResponse.json({ error: "slug və mətn tələb olunur" }, { status: 400 });
  }
  if (!authorName || authorName.length > 120) {
    return NextResponse.json({ error: "Ad 1–120 simvol arası olmalıdır" }, { status: 400 });
  }
  if (!authorEmail || !EMAIL_RE.test(authorEmail) || authorEmail.length > 200) {
    return NextResponse.json({ error: "Düzgün e-poçt daxil edin" }, { status: 400 });
  }

  const trimmed = text.trim().slice(0, 2000);

  const comment = await addComment(slug, {
    text: trimmed,
    authorName,
    authorEmail,
    userId: `guest:${authorEmail}`,
  });

  return NextResponse.json({ comment });
}
