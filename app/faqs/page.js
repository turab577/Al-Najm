import { PageHero, Faq, CtaBand } from "../components/ui";

export const metadata = { title: "FAQs" };

export default function Faqs() {
  return (
    <>
      <PageHero title="Frequently Asked Questions" crumb="FAQs" text="Everything you need to know about our classes, tutors and fees." />
      <section className="sec"><div className="wrap"><Faq /></div></section>
      <CtaBand />
    </>
  );
}
