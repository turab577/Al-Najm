"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { courses, WA } from "../lib/data";
import { WaIcon } from "./WaIcon";
import Select from "./Select";

const F = ({ l, children }) => <div className="field"><label>{l}</label>{children}</div>;

export default function WhatsAppForm({ title = "Book your free trial", trial = true }) {
  const pre = useSearchParams()?.get("course");
  const first = courses.find((c) => c.slug === pre)?.name || courses[0].name;
  const [f, setF] = useState({ name: "", phone: "", email: "", country: "", course: first, student: "Child", tutor: "No preference", time: "", msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const pick = (k) => (v) => setF({ ...f, [k]: v });

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      trial ? "Assalamu Alaikum! I'd like to book a *FREE trial class*." : "Assalamu Alaikum! I have an enquiry.",
      "",
      `*Name:* ${f.name}`, `*Phone:* ${f.phone}`, f.email ? `*Email:* ${f.email}` : null, `*Country:* ${f.country}`,
      `*Course:* ${f.course}`, `*Student:* ${f.student}`, `*Tutor:* ${f.tutor}`, `*Preferred time:* ${f.time || "Flexible"}`,
      f.msg ? `*Message:* ${f.msg}` : null,
    ].filter((x) => x !== null);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  };

  return (
    <form className="form" onSubmit={submit}>
      <h3>{title}</h3>
      <div className="row">
        <F l="Full name *"><input required value={f.name} onChange={set("name")} placeholder="Your name" /></F>
        <F l="WhatsApp number *"><input required type="tel" value={f.phone} onChange={set("phone")} placeholder="+1 555 000 0000" /></F>
      </div>
      <div className="row">
        <F l="Email"><input type="email" value={f.email} onChange={set("email")} placeholder="you@email.com" /></F>
        <F l="Country *"><input required value={f.country} onChange={set("country")} placeholder="e.g. United Kingdom" /></F>
      </div>
      <div className="row">
        <F l="Course"><Select label="Course" value={f.course} onChange={pick("course")} options={courses.map((c) => c.name)} /></F>
        <F l="Student"><Select label="Student" value={f.student} onChange={pick("student")} options={["Child", "Adult (Male)", "Adult (Female)"]} /></F>
      </div>
      <div className="row">
        <F l="Tutor preference"><Select label="Tutor preference" value={f.tutor} onChange={pick("tutor")} options={["No preference", "Male tutor", "Female tutor"]} /></F>
        <F l="Preferred time"><input value={f.time} onChange={set("time")} placeholder="e.g. Weekdays 6pm EST" /></F>
      </div>
      <F l="Message"><textarea rows={3} maxLength={300} value={f.msg} onChange={set("msg")} placeholder="Anything we should know? (optional)" /></F>
      <button className="btn btn-wa" type="submit"><WaIcon /> Send via WhatsApp</button>
      <p className="note">This opens WhatsApp with your details filled in. We usually reply within a few hours.</p>
    </form>
  );
}
