import * as I from "lucide-react";
import { stats, why, steps } from "../lib/data";
import { PageHero, Head, Checks, CtaBand, Visual } from "../components/ui";

export const metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <PageHero title="About Al-Najm" text="Our mission is to make authentic, high-quality Quran education available to every Muslim home, wherever it is." />
      <section className="sec">
        <div className="wrap split">
          <Visual name="about-story" scene="mosque" alt="Our academy" />
          <div>
            <Head eyebrow="Our Story" title="Teaching the Quran with <span>care and excellence</span>" />
            <p className="lead">Al-Najm began with a small group of teachers who wanted Muslim families living abroad to have the same quality Quran teaching they knew at home. Today our tutors teach students in more than 30 countries.</p>
            <p className="lead" style={{ marginTop: 14 }}>We combine traditional teaching methods with the convenience of live online classes, so that students learn correctly, consistently and with love for the Book of Allah.</p>
            <Checks items={["Qualified, background-checked tutors", "Personal learning plan for every student", "Safe, supervised online classes for children"]} />
          </div>
        </div>
      </section>
      <div className="wrap"><div className="stats-box">{stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>
      <section className="sec">
        <div className="wrap">
          <div className="grid g3" style={{ marginTop: 0 }}>
            {[["Target", "Our Mission", "To make authentic Quran education easy to reach, affordable and engaging for every student."], ["Eye", "Our Vision", "A generation that recites the Quran beautifully, understands it and lives by it."], ["Heart", "Our Values", "Sincerity, excellence, patience and respect in every class we teach."]].map(([ic, t, d]) => { const Ic = I[ic]; return <div className="card" key={t}><div className="icon"><Ic size={24} /></div><h3>{t}</h3><p>{d}</p></div>; })}
          </div>
        </div>
      </section>
      <section className="sec dark">
        <div className="pattern" />
        <div className="wrap" style={{ position: "relative" }}>
          <Head center eyebrow="Why Al-Najm" title="What makes us <span>different</span>" />
          <div className="grid g3">{why.map(([ic, t, d]) => { const Ic = I[ic]; return <div className="card" key={t}><div className="icon"><Ic size={24} /></div><h3>{t}</h3><p>{d}</p></div>; })}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="Process" title="How we <span>get you started</span>" />
          <div className="grid g4">{steps.map(([t, d], i) => <div className="card" key={t}><div className="step-n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
