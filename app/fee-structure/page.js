import Link from "next/link";
import { Check } from "lucide-react";
import { faqs } from "../lib/data";
import Plans from "../components/Plans";
import { PageHero, Head, Faq, CtaBand } from "../components/ui";

export const metadata = { title: "Fee Structure" };

export default function Fees() {
  return (
    <>
      <PageHero title="Fee Structure" text="Simple monthly plans starting from $30 a month. No contracts and no hidden charges, and your first class is free." />
      <section className="sec">
        <div className="wrap center">
          <Head center eyebrow="Pricing" title="Choose a <span>plan that fits</span>" lead="All classes are live, one-on-one and 30 minutes long." />
          <Plans />
          <p className="note" style={{ marginTop: 30 }}>Need longer classes or a custom schedule? <Link href="/contact" className="link">Contact us</Link></p>
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Every plan includes" title="What's <span>included</span>" />
          <div className="grid g4">
            {["Free trial class", "Male or female tutor", "Monthly progress report", "Makeup classes", "Flexible scheduling", "Tutor change at no cost", "Course materials", "WhatsApp support"].map((x) => (
              <div className="card" key={x} style={{ display: "flex", gap: 12, alignItems: "center", padding: 22 }}><Check size={20} color="var(--teal)" /><b style={{ fontWeight: 600 }}>{x}</b></div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="FAQs" title="Fee <span>questions</span>" />
          <Faq items={[faqs[5], faqs[0], faqs[7], faqs[4]]} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
