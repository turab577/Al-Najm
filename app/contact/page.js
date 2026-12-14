import { Suspense } from "react";
import { Mail, Phone, Clock } from "lucide-react";
import { EMAIL, PHONE, WA } from "../lib/data";
import { PageHero, Head, WaIcon } from "../components/ui";
import WhatsAppForm from "../components/WhatsAppForm";

export const metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Us" text="Questions about courses, fees or timings? We're happy to help." />
      <section className="sec">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <Head eyebrow="Get in Touch" title="We'd love to <span>hear from you</span>" lead="Send us a message on WhatsApp or by email. Our support team is available around the clock." />
            <div className="cinfo">
              <a href={`https://wa.me/${WA}`} target="_blank"><i style={{ background: "#25D366", color: "#fff" }}><WaIcon /></i><div><small>WhatsApp</small><b>{PHONE}</b></div></a>
              <a href={`mailto:${EMAIL}`}><i><Mail size={20} /></i><div><small>Email</small><b>{EMAIL}</b></div></a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}><i><Phone size={20} /></i><div><small>Phone</small><b>{PHONE}</b></div></a>
              <div><i><Clock size={20} /></i><div><small>Availability</small><b>24/7, every day</b></div></div>
            </div>
          </div>
          <Suspense><WhatsAppForm title="Send us a message" trial={false} /></Suspense>
        </div>
      </section>
    </>
  );
}
