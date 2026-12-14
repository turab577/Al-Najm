import { Suspense } from "react";
import { PageHero, Head, Checks } from "../components/ui";
import WhatsAppForm from "../components/WhatsAppForm";

export const metadata = { title: "Book a Free Trial Class" };

export default function FreeTrial() {
  return (
    <>
      <PageHero title="Book a Free Trial" text="Your first class is free, with no payment details needed. Meet your tutor and start your journey with confidence." />
      <section className="sec">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <Head eyebrow="How it works" title="Three steps to <span>your first class</span>" />
            <ol className="list" style={{ listStyle: "none" }}>
              {["Fill in the form. It opens WhatsApp with your details ready to send.", "Our team confirms a time and matches you with a suitable tutor.", "Join your free class on Zoom or Skype and get a level assessment."].map((s, i) => (
                <li key={s}><span className="step-n" style={{ margin: 0, flex: "none" }}>{i + 1}</span><span style={{ paddingTop: 8 }}>{s}</span></li>
              ))}
            </ol>
            <Checks items={["100% free, no obligation", "Male and female tutors", "All ages and levels"]} />
          </div>
          <Suspense><WhatsAppForm /></Suspense>
        </div>
      </section>
    </>
  );
}
