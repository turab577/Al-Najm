import { blogs } from "./blogs";

// Articles published from the admin panel (Supabase), merged with the built-in posts.
// Cached with the "articles" tag; the admin panel calls /api/revalidate on publish,
// so changes appear instantly. The 60s revalidate is only a fallback.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const COLS = "slug,title,category,excerpt,cover_url,read_minutes,published_at,updated_at";

async function q(params) {
  if (!URL || !KEY) return [];
  try {
    const r = await fetch(`${URL}/rest/v1/articles?${params}`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
      next: { revalidate: 60, tags: ["articles"] },
    });
    return r.ok ? await r.json() : [];
  } catch {
    return [];
  }
}

// Plain-text format from the admin editor -> the same blocks the blog page already renders.
export function parseBody(text = "") {
  return text.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const lines = b.split("\n");
    if (b.startsWith("## ")) return ["h", b.slice(3).trim()];
    if (lines.every((l) => /^[-*] /.test(l))) return ["ul", lines.map((l) => l.slice(2).trim())];
    if (b.startsWith(">")) {
      const [quote, source = ""] = lines.map((l) => l.replace(/^>\s?/, "")).join(" ").split(/\s+(?:—|--)\s+/);
      return ["quote", quote, source];
    }
    return ["p", lines.join(" ")];
  });
}

const toPost = (a) => ({
  slug: a.slug, title: a.title, category: a.category, excerpt: a.excerpt,
  date: a.published_at, updated: a.updated_at || a.published_at, read: `${a.read_minutes} min read`, cover: a.cover_url, art: "online",
  // Admin editor saves HTML; older plain-text bodies still use the block format.
  html: a.body?.trimStart().startsWith("<") ? a.body : undefined,
  body: a.body && !a.body.trimStart().startsWith("<") ? parseBody(a.body) : undefined,
});

export async function getPosts() {
  const live = (await q(`select=${COLS}&order=published_at.desc`)).map(toPost);
  const seen = new Set(live.map((p) => p.slug));
  return [...live, ...blogs.filter((b) => !seen.has(b.slug))];
}

export async function getPost(slug) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  const [a] = await q(`select=${COLS},body&slug=eq.${slug}&limit=1`);
  return a ? toPost(a) : blogs.find((b) => b.slug === slug) || null;
}
