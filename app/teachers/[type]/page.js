import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { tutorTypes, courses, WA } from "../../lib/data";
import { PageHero, Head, CtaBand, Faq, Qualifications, WaIcon, pic } from "../../components/ui";
import CourseIcon from "../../components/CourseIcon";

export const generateStaticParams = () => tutorTypes.map((t) => ({ type: t.slug }));

export async function generateMetadata({ params }) {
  const { type } = await params;
  const t = tutorTypes.find((x) => x.slug === type);
  return t ? { title: `Online ${t.title}`, description: t.short } : {};
}

export default async function TutorType({ params }) {
  const { type } = await params;
  const t = tutorTypes.find((x) => x.slug === type);
  if (!t) notFound();
  const g = t.slug === "male" ? "male" : "female";
  const src = pic(`/images/teachers/${t.slug}`);
  const faqs = [
    [`How do I get a ${g} Quran teacher?`, `Book a free trial and choose "${g === "male" ? "Male" : "Female"} tutor" as your preference. Our coordinator matches you with a ${g} tutor who specializes in your course and fits your timings.`],
    [`Do ${g} teachers teach every course?`, `Yes. Our ${g} tutors teach every course, from Noorani Qaida to Hifz, Tajweed, Arabic and Islamic Studies.`],
    ["What languages do they teach in?", "English, Urdu and Arabic."],
    ["Can I switch tutors later?", "Yes. You can ask for a different tutor at any time, at no extra cost."],
    ["Is the first class really free?", "Yes. Your trial class is completely free, with no obligation to enrol."],
  ];

  return (
    <>
      <PageHero title={t.title} text={t.long} crumb={<><Link href="/teachers">Teachers</Link> / {t.title}</>} />
      <section className="sec">
        <div className="wrap detail">
          <div>
            {src && <div className="banner" style={{ position: "relative" }}><Image src={src} alt={t.title} fill priority sizes="760px" style={{ objectFit: "cover", borderRadius: "var(--r)" }} /></div>}
            <h2>Why learn with a {g} teacher?</h2>
            <p>{t.why}</p>
            <h2>Who learns with our {g} tutors</h2>
            <div className="grid g3" style={{ marginTop: 16 }}>
              {t.who.map(([h, d], i) => <div className="card" key={h} style={{ padding: 24 }}><div className="step-n">0{i + 1}</div><h3 style={{ fontSize: "1.05rem" }}>{h}</h3><p>{d}</p></div>)}
            </div>
            <h2>How do I get a {g} teacher?</h2>
            <p>Tell us the course, the student's age and your preferred timings, and choose a {g} tutor. Our coordinator will match you and book a free trial class. If the tutor isn't the right fit, you can ask for another before you enrol.</p>
          </div>
          <aside className="sidebar">
            <div className="card">
              <h3>At a glance</h3>
              <div className="facts">{t.glance.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
              <div style={{ display: "grid", gap: 10 }}>
                <Link href="/free-trial" className="btn btn-gold">Book Free Trial <ArrowRight size={18} /></Link>
                <a href={`https://wa.me/${WA}?text=${encodeURIComponent(`Assalamu Alaikum! I'd like a ${g} Quran teacher.`)}`} target="_blank" className="btn btn-wa"><WaIcon /> Ask on WhatsApp</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Qualifications" title={`Our ${g} tutors <span>are</span>`} />
          <Qualifications />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="What They Teach" title={`Courses with our <span>${g} tutors</span>`} />
          <div className="grid g4">
            {courses.filter((c) => t.teaches.includes(c.slug)).map((c) => (
              <Link href={`/courses/${c.slug}`} className="card" key={c.slug} style={{ display: "flex", gap: 14, alignItems: "center", padding: 22 }}>
                <span className="icon" style={{ margin: 0, width: 46, height: 46, flex: "none" }}><CourseIcon slug={c.slug} size={22} /></span>
                <b style={{ fontWeight: 600 }}>{c.name}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="FAQs" title={`About our <span>${g} teachers</span>`} />
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
