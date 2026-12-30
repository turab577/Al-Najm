// Enrollment checkout. Validates the form, prices it on the server, saves a
// pending enrollment and returns a Kelviq checkout URL for the modal.
// The API key, plan identifiers and prices never come from the browser.
import { randomUUID } from "node:crypto";
import { parsePhoneNumberFromString, getCountries } from "libphonenumber-js/min";
import { courses } from "../../lib/data";
import { planById, quote, MONTHS, MAX_STUDENTS } from "../../lib/pricing";

export const dynamic = "force-dynamic";

const COURSES = new Set(courses.map((c) => c.name));
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const hits = new Map(); // per-IP limit: 8 checkouts / 10 min
const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max) : "");

function validate(b) {
  const parent = clean(b?.parent, 80);
  const email = clean(b?.email, 254).toLowerCase();
  const country = clean(b?.country, 2).toUpperCase();
  const phone = parsePhoneNumberFromString(clean(b?.phone, 30), getCountries().includes(country) ? country : undefined);
  if (parent.length < 2) return { error: "Please enter your name." };
  if (!phone || !phone.isPossible()) return { error: "Please enter a valid phone / WhatsApp number for the selected country." };
  if (!EMAIL.test(email)) return { error: "Please enter a valid email address." };
  if (!Array.isArray(b?.students) || b.students.length < 1 || b.students.length > MAX_STUDENTS) return { error: "Add between 1 and 8 students." };
  const students = [];
  for (const s of b.students) {
    const name = clean(s?.name, 80);
    const course = clean(s?.course, 60);
    if (name.length < 2) return { error: "Please enter each student's full name." };
    if (!planById(s?.plan)) return { error: "Please choose a plan for each student." };
    if (course && !COURSES.has(course)) return { error: "Please choose a course from the list." };
    students.push({ name, plan: s.plan, course: course || null });
  }
  const type = b?.type === "upfront" ? "upfront" : b?.type === "monthly" ? "monthly" : null;
  const months = Number(b?.months);
  if (!type) return { error: "Please choose a payment type." };
  if (!MONTHS.includes(months)) return { error: "Please choose a subscription length." };
  return { data: { parent, email, phone: phone.formatInternational(), students, type, months } };
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== request.headers.get("host")) return json({ error: "Forbidden" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 20_000) return json({ error: "Bad request" }, 413);

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  if (recent.length >= 8) return json({ error: "Too many attempts. Please try again in a few minutes." }, 429);
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) hits.clear();

  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  const { data: f, error } = validate(body);
  if (error) return json({ error }, 400);

  const q = quote(f.students, f.months, f.type);
  const base = process.env.KELVIQ_API_BASE, key = process.env.KELVIQ_SERVER_KEY;
  const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL, sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!base || !key || !sbUrl || !sbKey) return json({ error: "Checkout is not configured" }, 503);

  const id = randomUUID();
  const customerId = `en_${id.replace(/-/g, "")}`;

  try {
    // 1. Checkout session for the exact amount.
    const r = await fetch(`${base}/checkout/`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        planIdentifier: "quran-classes",
        chargePeriod: f.type === "upfront" ? "ONE_TIME" : "MONTHLY",
        customAmount: q.total,
        currencyCode: "USD",
        taxBehavior: "EXCLUSIVE",
        uiMode: "embedded",
        customerId,
        email: f.email,
        lockEmail: true,
        discountsEnabled: true,
        customization: {
          branding: { brandName: "Al-Najm Quran Academy" },
          theme: { schemes: { light: { primary: "#0A1633", primaryForeground: "#FFFFFF", primaryHover: "#1C3166", focusRing: "#D9AE5F" } } },
        },
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const k = await r.json().catch(() => ({}));
    if (!r.ok || !k.checkoutUrl) { console.error("kelviq checkout", r.status, JSON.stringify(k).slice(0, 200)); return json({ error: "Could not start checkout. Please try again." }, 502); }

    // 2. Save the pending enrollment (insert-only access for the website).
    const s = await fetch(`${sbUrl}/rest/v1/enrollments`, {
      method: "POST",
      headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        id, parent_name: f.parent, phone: f.phone, email: f.email,
        students: f.students.map((st, i) => ({ ...st, share: q.shares[i] })),
        payment_type: f.type, months: f.months, monthly_amount: q.monthly, total_amount: q.total,
        currency: "USD", kelviq_session_id: String(k.checkoutSessionId || "").slice(0, 200) || null, kelviq_customer_id: customerId,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!s.ok) { console.error("enrollment insert", s.status, (await s.text()).slice(0, 200)); return json({ error: "Could not save your details. Please try again." }, 502); }

    return json({ url: k.checkoutUrl });
  } catch (e) {
    console.error("checkout", e?.message);
    return json({ error: "Could not start checkout. Please try again." }, 502);
  }
}
