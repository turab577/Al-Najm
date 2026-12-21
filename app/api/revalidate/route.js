import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

// Called by the admin panel after an article is published, edited or removed.
export async function POST(req) {
  const given = Buffer.from(req.headers.get("x-revalidate-secret") || "");
  const secret = Buffer.from(process.env.REVALIDATE_SECRET || "");
  if (secret.length < 32 || given.length !== secret.length || !timingSafeEqual(given, secret)) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("articles", { expire: 0 });
  return Response.json({ ok: true });
}
