import { courses, tutorTypes } from "./lib/data";
import { getPosts } from "./lib/articles";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// /sitemap.xml: includes every published article. Refreshed instantly when the admin publishes.
export default async function sitemap() {
  const pages = ["", "/about", "/courses", "/teachers", "/fee-structure", "/free-trial", "/blog", "/faqs", "/contact"]
    .map((p) => ({ url: `${SITE}${p}`, changeFrequency: p === "/blog" ? "daily" : "monthly", priority: p === "" ? 1 : 0.7 }));
  const posts = (await getPosts()).map((b) => ({
    url: `${SITE}/blog/${b.slug}`, lastModified: new Date(b.updated || b.date), changeFrequency: "monthly", priority: 0.8,
    ...(b.cover?.startsWith("http") ? { images: [b.cover] } : {}),
  }));
  return [
    ...pages,
    ...courses.map((c) => ({ url: `${SITE}/courses/${c.slug}`, changeFrequency: "monthly", priority: 0.8 })),
    ...tutorTypes.map((t) => ({ url: `${SITE}/teachers/${t.slug}`, changeFrequency: "monthly", priority: 0.6 })),
    ...posts,
  ];
}
