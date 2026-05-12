export function stripHtml(value: string): string {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractListItemsFromHtml(html?: string): string[] {
  if (!html?.trim()) return [];
  const liMatches = Array.from(html.matchAll(/<li[^>]*>(.*?)<\/li>/gi));
  if (liMatches.length > 0) {
    return liMatches.map((m) => stripHtml(m[1] ?? "")).filter(Boolean);
  }
  const text = stripHtml(html);
  return text ? [text] : [];
}
