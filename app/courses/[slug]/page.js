import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, ArrowRight } from "lucide-react";
import { courses, faqs, WA } from "../../lib/data";
import { PageHero, CourseCard, pic, Faq, CtaBand, WaIcon } from "../../components/ui";

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  return c ? { title: `${c.name} Course Online`, description: c.short } : {};
}

export default async function Course({ params }) {
  const { slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  if (!c) notFound();
  const related = courses.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero title={c.name} text={c.short} crumb={<><Link href="/courses">Courses</Link> / {c.name}</>} />
      <section className="sec">
        <div className="wrap detail">
          <div>
            {pic(`/images/courses/${c.slug}`) && <img className="banner" src={pic(`/images/courses/${c.slug}`)} alt={c.name} />}
            <h2>Course overview</h2>
            <p>{c.about}</p>
            <h2>What you will learn</h2>
            <div className="learn">{c.learn.map((l) => <div key={l}><CircleCheck size={18} />{l}</div>)}</div>
            <h2>Who is this course for?</h2>
            <p>This course suits {c.age.toLowerCase()} at {c.level.toLowerCase()} level. Every class is one-on-one, so the pace and content follow the student's progress. Male and female tutors are available.</p>
            <h2>Common questions</h2>
            <div style={{ marginTop: -30 }}><Faq items={faqs.slice(0, 4)} /></div>
          </div>
          <aside className="sidebar">
            <div className="card">
              <h3>Course at a glance</h3>
              <div className="facts">
                {[["Format", "1-on-1 live online"], ["Level", c.level], ["Age group", c.age], ["Duration", c.duration], ["Class length", "30 minutes"], ["Tutors", "Male & female"], ["Fee", "From $30/month"]].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                <Link href={`/free-trial?course=${c.slug}`} className="btn btn-gold">Book Free Trial <ArrowRight size={18} /></Link>
                <a href={`https://wa.me/${WA}?text=${encodeURIComponent(`Assalamu Alaikum! I'm interested in the ${c.name} course.`)}`} target="_blank" className="btn btn-wa"><WaIcon /> Ask on WhatsApp</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <h2 className="title center">Related courses</h2>
          <div className="grid g3" style={{ marginTop: 30 }}>{related.map((r) => <CourseCard key={r.slug} c={r} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
