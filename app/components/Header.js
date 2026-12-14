"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X, Mail, Phone, Clock, UserRound } from "lucide-react";
import { courses, EMAIL, PHONE } from "../lib/data";
import CourseIcon from "./CourseIcon";

const nav = [["/", "Home"], ["/about", "About"], ["/teachers", "Teachers"], ["/fee-structure", "Fee Structure"], ["/blog", "Blog"], ["/faqs", "FAQs"], ["/contact", "Contact"]];

export function Logo() {
  return (
    <Link href="/" className="logo">
      <Image src="/logo.png" alt="Al-Najm Quran Academy logo" width={52} height={52} className="logo-mark" priority />
      <span><b>Al-Najm</b><small>Quran Academy</small></span>
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const on = (h) => (h === "/" ? path === "/" : path.startsWith(h)) ? "on" : "";

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div>
            <span><Mail size={14} /> {EMAIL}</span>
            <span className="hide"><Phone size={14} /> {PHONE}</span>
          </div>
          <span className="hide"><Clock size={14} /> Classes available 24/7</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Logo />
          <nav className="menu">
            <Link href="/" className={on("/")}>Home</Link>
            <div className="dd">
              <button className={on("/courses")}>Courses <ChevronDown size={16} /></button>
              <div className="dd-panel">
                {courses.map((c) => (
                  <Link key={c.slug} href={`/courses/${c.slug}`}><i><CourseIcon slug={c.slug} size={17} /></i>{c.name}</Link>
                ))}
                <Link href="/courses" style={{ fontWeight: 600, color: "var(--gold)" }}>View all courses →</Link>
              </div>
            </div>
            {nav.slice(1).map(([h, l]) => h === "/teachers" ? (
              <div className="dd" key={h}>
                <button className={on(h)}>{l} <ChevronDown size={16} /></button>
                <div className="dd-panel" style={{ width: 250 }}>
                  <Link href="/teachers/male"><i><UserRound size={17} /></i>Male Teachers</Link>
                  <Link href="/teachers/female"><i><UserRound size={17} /></i>Female Teachers</Link>
                  <Link href="/teachers" style={{ fontWeight: 600, color: "var(--gold)" }}>About our teachers →</Link>
                </div>
              </div>
            ) : <Link key={h} href={h} className={on(h)}>{l}</Link>)}
          </nav>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Link href="/free-trial" className="btn btn-gold btn-sm header-cta">Book Free Trial</Link>
            <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        <div className={`mobile ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {[nav[0], ["/courses", "Courses"], ...nav.slice(1), ["/free-trial", "Book Free Trial"]].map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
        </div>
      </header>
    </>
  );
}
