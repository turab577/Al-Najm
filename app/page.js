import Link from "next/link";
import { Suspense } from "react";
import * as I from "lucide-react";
import { stats, why, steps, countries, faqs, WA } from "./lib/data";
import { Head, CourseGrid, Visual, TutorTypes, pic, BlogGrid, Faq, CtaBand, Checks, WaIcon } from "./components/ui";
import WhatsAppForm from "./components/WhatsAppForm";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="pattern" />
        <div className="wrap">
          <div>
            <span className="badge"><I.Star size={14} fill="currentColor" color="#D9AE5F" /> Trusted by <b>2,500+</b> students worldwide</span>
            <h1>Learn the Holy Quran Online with <span>Expert Tutors</span></h1>
            <p>Live one-on-one classes for kids and adults: Qaida, Nazra, Tajweed, Hifz and more. Male and female tutors are available 24/7 in your time zone.</p>
            <div className="cta">
              <Link href="/free-trial" className="btn btn-gold">Book Free Trial <I.ArrowRight size={18} /></Link>
              <a href={`https://wa.me/${WA}`} target="_blank" className="btn btn-line"><WaIcon /> Chat on WhatsApp</a>
            </div>
            <div className="checks">
              <span><I.CircleCheck size={18} /> Free trial class</span>
              <span><I.CircleCheck size={18} /> Female tutors</span>
              <span><I.CircleCheck size={18} /> Flexible timings</span>
            </div>
          </div>
          <div className="hero-art">
            {pic("/images/hero") && <div className="hero-img"><img src={pic("/images/hero")} alt="Online Quran class" /></div>}
            <div className={`frame ${pic("/images/hero") ? "frame-sm" : ""}`}>
              <div className="ar">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div>
              <p>"Read in the name of your Lord who created." Surah Al-Alaq 96:1</p>
            </div>
            <div className="float f1"><i><I.GraduationCap size={20} /></i><div><b>40+</b>Certified tutors</div></div>
            <div className="float f2"><i><I.Globe size={20} /></i><div><b>30+</b>Countries</div></div>
          </div>
        </div>
      </section>

      <div className="wrap stats">
        <div className="stats-box">{stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}</div>
      </div>

      <section className="sec">
        <div className="wrap split">
          <Visual name="about" scene="quran" alt="Student reading the Quran" />
          <div>
            <Head eyebrow="About Us" title="Bringing the Quran into <span>every home</span>" />
            <p className="lead">Al-Najm Quran Academy teaches the Quran online through live, private classes. Our tutors are qualified and caring, and they adapt every lesson to the student, whether a four-year-old learning the alphabet or an adult perfecting Tajweed.</p>
            <Checks items={["Ijazah-certified male and female tutors", "Structured syllabus with monthly progress reports", "Classes on Zoom, Skype or Google Meet", "Affordable plans for individuals and families"]} />
            <Link href="/about" className="btn btn-navy">More About Us <I.ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Our Courses" title="Courses for <span>every learner</span>" lead="From your first Arabic letter to completing Hifz, each course follows a clear syllabus taught by specialist tutors." />
          <CourseGrid />
        </div>
      </section>

      <section className="sec dark">
        <div className="pattern" />
        <div className="wrap" style={{ position: "relative" }}>
          <Head center eyebrow="How It Works" title="Start in <span>four simple steps</span>" lead="Getting started takes only a few minutes." />
          <div className="grid g4">
            {steps.map(([t, d], i) => <div className="card" key={t}><div className="step-n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Why Choose Us" title="Why families <span>trust us</span>" lead="We focus on quality teaching, so that every student learns well and enjoys it." />
          <div className="grid g3">
            {why.map(([ic, t, d]) => { const Ic = I[ic]; return <div className="card" key={t}><div className="icon"><Ic size={24} /></div><h3>{t}</h3><p>{d}</p></div>; })}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Our Teachers" title="Learn from <span>qualified tutors</span>" lead="Certified male and female tutors, matched to your course, level and schedule." />
          <TutorTypes />
          <div className="center" style={{ marginTop: 40 }}><Link href="/teachers" className="btn btn-navy">About Our Teachers <I.ArrowRight size={18} /></Link></div>
        </div>
      </section>

<section className="sec sec-alt">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <Head eyebrow="Free Trial" title="Book your <span>free trial class</span> today" lead="Fill in your details and tap send. WhatsApp opens with your message ready, and our team will arrange your trial with a suitable tutor." />
            <Checks items={["No payment details needed", "Level assessment by your tutor", "Choose a male or female tutor", "Reply within a few hours"]} />
          </div>
          <Suspense><WhatsAppForm /></Suspense>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Worldwide" title="Students from <span>30+ countries</span>" />
          <div className="flags">{countries.map((c) => <span key={c}>{c}</span>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Our Blog" title="Latest <span>articles</span>" lead="Guides and advice for your Quran learning journey." />
          <BlogGrid limit={3} />
          <div className="center" style={{ marginTop: 40 }}><Link href="/blog" className="btn btn-navy">View All Articles <I.ArrowRight size={18} /></Link></div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="FAQs" title="Frequently asked <span>questions</span>" />
          <Faq items={faqs.slice(0, 5)} />
          <div className="center" style={{ marginTop: 30 }}><Link href="/faqs" className="link">View all FAQs <I.ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
