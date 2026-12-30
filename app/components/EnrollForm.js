"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Lock } from "lucide-react";
import Select from "./Select";
import PhoneField from "./PhoneField";
import { courses } from "../lib/data";
import { PLANS, MONTHS, MAX_STUDENTS, planById, quote } from "../lib/pricing";

const planLabel = (p) => `${p.name}: ${p.classes} ($${p.price}/mo)`;
const PLAN_LABELS = PLANS.map(planLabel);
const NO_COURSE = "Not sure yet";
const COURSE_OPTS = [NO_COURSE, ...courses.map((c) => c.name)];
const TYPES = { monthly: "Monthly (billed each month, then stops)", upfront: "Pay upfront (one payment)" };
const money = (n) => `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

const F = ({ l, children, wide }) => <div className={`field ${wide ? "wide" : ""}`}><label>{l}</label>{children}</div>;

export default function EnrollForm({ initialPlan = "popular", initialStudents = 1 }) {
  const router = useRouter();
  const start = planById(initialPlan) ? initialPlan : "popular";
  const [f, setF] = useState({ parent: "", country: "US", phone: "", email: "" });
  // Default the country code to the visitor's browser region.
  useEffect(() => {
    const region = (navigator.languages || [navigator.language]).map((l) => l?.split("-")[1]).find((r) => r && /^[A-Z]{2}$/i.test(r));
    if (region) setF((x) => ({ ...x, country: region.toUpperCase() }));
  }, []);
  const [students, setStudents] = useState(() => Array.from({ length: Math.min(Math.max(initialStudents, 1), MAX_STUDENTS) }, () => ({ name: "", plan: start, course: NO_COURSE })));
  const [type, setType] = useState("monthly");
  const [months, setMonths] = useState(3);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const q = useMemo(() => quote(students, months, type), [students, months, type]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setStu = (i, k, v) => setStudents(students.map((s, j) => (j === i ? { ...s, [k]: v } : s)));
  const n = students.length;

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parent: f.parent, country: f.country, phone: f.phone, email: f.email, type, months,
          students: students.map((s) => ({ name: s.name, plan: s.plan, course: s.course === NO_COURSE ? "" : s.course })),
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.url) throw new Error(data.error || "Could not start checkout. Please try again.");
      const { open } = await import("@kelviq/js-checkout");
      open({
        url: data.url, theme: "light", size: "lg", title: "Secure checkout", dismissible: false,
        onSuccess: () => router.push("/thank-you"),
        onError: (er) => setError(er?.message || "Checkout failed. Please try again."),
      });
    } catch (er) {
      setError(er.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form enroll" onSubmit={submit}>
      <p className="enroll-h">Your details</p>
      <div className="row3">
        <F l="Your name *"><input required minLength={2} maxLength={80} value={f.parent} onChange={set("parent")} placeholder="Parent, guardian or student" autoComplete="name" /></F>
        <F l="Phone / WhatsApp *">
          <PhoneField country={f.country} onCountry={(c) => setF({ ...f, country: c })} value={f.phone} onChange={set("phone")} />
        </F>
        <F l="Email *"><input required type="email" maxLength={254} value={f.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" /></F>
      </div>
      <p className="note">We&apos;ll send receipts to this email. Enrolling yourself? Enter your own name as the student below too.</p>

      <p className="enroll-h">{n > 1 ? "Students" : "Student"}</p>
      {students.map((s, i) => (
        <div className="row3 stu" key={i}>
          <F l={n > 1 ? `Student ${i + 1} full name *` : "Student's full name *"}>
            <input required minLength={2} maxLength={80} value={s.name} onChange={(e) => setStu(i, "name", e.target.value)} placeholder="Full name" />
          </F>
          <F l="Plan"><Select label="Plan" value={planLabel(planById(s.plan))} onChange={(v) => setStu(i, "plan", PLANS[PLAN_LABELS.indexOf(v)].id)} options={PLAN_LABELS} /></F>
          <F l="Course (optional)">
            <div className="stu-last">
              <Select label="Course" value={s.course} onChange={(v) => setStu(i, "course", v)} options={COURSE_OPTS} />
              {n > 1 && <button type="button" className="stu-rm" aria-label={`Remove student ${i + 1}`} onClick={() => setStudents(students.filter((_, j) => j !== i))}><X size={18} /></button>}
            </div>
          </F>
        </div>
      ))}
      {n < MAX_STUDENTS && (
        <button type="button" className="add-stu" onClick={() => setStudents([...students, { name: "", plan: students[n - 1].plan, course: NO_COURSE }])}>
          <Plus size={18} /> Add another student
        </button>
      )}

      <p className="enroll-h">Billing</p>
      <div className="row3">
        <F l="Payment type"><Select label="Payment type" value={TYPES[type]} onChange={(v) => setType(v === TYPES.upfront ? "upfront" : "monthly")} options={Object.values(TYPES)} /></F>
        <F l="Subscription length"><Select label="Subscription length" value={`${months} months`} onChange={(v) => setMonths(parseInt(v, 10))} options={MONTHS.map((m) => `${m} months`)} /></F>
      </div>

      <div className="summary" aria-live="polite">
        {type === "monthly" ? (
          <p><b>{money(q.monthly)}/month</b> for {n} student{n > 1 ? "s" : ""}, billed automatically each month for {months} months, then it stops. Total {money(q.monthly * months)}.</p>
        ) : (
          <p><b>{money(q.total)}</b> paid once for {n} student{n > 1 ? "s" : ""}, covering {months} months ({money(q.monthly)}/month). No further charges.</p>
        )}
        {q.family && <p className="fam">Family package applied: {q.family.students} students on the Regular plan for {money(q.family.price)}/month{q.family.students > 4 ? ` ($130 for 4 + $30 for each extra student)` : ""}.</p>}
        <p className="small">Prices in USD, before tax. Any sales tax for your country is added and shown at checkout. Secure payment by card or Google Pay.</p>
      </div>

      {error && <p className="plan-err" role="alert">{error}</p>}
      <button className="btn btn-gold enroll-go" type="submit" disabled={busy}><Lock size={17} /> {busy ? "Opening secure checkout…" : "Continue to secure payment"}</button>
    </form>
  );
}
