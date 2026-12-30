import Link from "next/link";
import { PageHero } from "../components/ui";

export const metadata = { title: "Thank You", robots: { index: false } };

export default function ThankYou() {
  return (
    <>
      <PageHero title="Jazakallahu Khairan!" text="Your subscription is confirmed. A receipt has been sent to your email." />
      <section className="sec">
        <div className="wrap center">
          <p className="note" style={{ marginBottom: 24 }}>Our team will contact you on WhatsApp within 24 hours to match you with a tutor and set your class times.</p>
          <Link href="/" className="btn btn-navy">Back to home</Link>
        </div>
      </section>
    </>
  );
}
