import Link from "next/link";
import { chooseSteps, courses } from "../lib/data";
import { PageHero, Head, CtaBand, Faq, TutorTypes, Qualifications } from "../components/ui";
import CourseIcon from "../components/CourseIcon";

export const metadata = { title: "Our Quran Teachers", description: "Certified male and female online Quran tutors, matched to your course, level and schedule." };

const faqs = [
  ["Can I choose between a male and a female teacher?", "Yes. Tell us your preference when you book and we'll match you with a suitable male or female tutor."],
  ["How are your teachers selected?", "Every tutor goes through a recitation test, a teaching demo and a background check before joining. Most hold Ijazah or a degree from a recognized Islamic institute."],
  ["Can I change my teacher later?", "Yes. If you're not comfortable with your tutor at any point, we'll arrange a new one at no extra cost."],
  ["Do the teachers speak English?", "Yes. All of our tutors teach in English, and many also teach in Urdu and Arabic."],
  ["Are classes safe for children?", "Classes are one-on-one, online and scheduled with parents. Parents are welcome to sit in on any lesson."],
];

export default function Teachers() {
  return (
    <>
      <PageHero title="Our Quran Teachers" text="Certified, experienced male and female tutors who teach live one-on-one, matched to your course, level and timings." />
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Choose Your Tutor" title="Male & <span>female teachers</span>" lead="Choose the tutor you're most comfortable with. Both teach every course we offer." />
          <TutorTypes />
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Qualifications" title="What every tutor <span>brings</span>" lead="We only hire tutors who meet a high standard of knowledge, recitation and teaching." />
          <Qualifications />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Specialists" title="Tutors matched to <span>your course</span>" lead="Each course is taught by tutors who specialize in it." />
          <div className="grid g4">
            {courses.map((c) => (
              <Link href={`/courses/${c.slug}`} className="card" key={c.slug} style={{ display: "flex", gap: 14, alignItems: "center", padding: 22 }}>
                <span className="icon" style={{ margin: 0, width: 46, height: 46, flex: "none" }}><CourseIcon slug={c.slug} size={22} /></span>
                <b style={{ fontWeight: 600 }}>{c.name}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec dark">
        <div className="pattern" />
        <div className="wrap" style={{ position: "relative" }}>
          <Head center eyebrow="How It Works" title="How to choose <span>your teacher</span>" />
          <div className="grid g4">{chooseSteps.map(([t, d], i) => <div className="card" key={t}><div className="step-n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="FAQs" title="Questions about <span>our teachers</span>" />
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
