import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { ArrowRight, Check, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { courses, faqs, WA, EMAIL, PHONE, tutorTypes, qualifications } from "../lib/data";
import { Logo } from "./Header";
import Art from "./Art";
import CourseIcon from "./CourseIcon";
import { fmtDate } from "../lib/blogs";
import { getPosts } from "../lib/articles";

export { WaIcon } from "./WaIcon";
import { WaIcon } from "./WaIcon";

export const Head = ({ eyebrow, title, lead, center }) => (
  <div className={center ? "center" : ""}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="title" dangerouslySetInnerHTML={{ __html: title }} />
    {lead && <p className="lead">{lead}</p>}
  </div>
);

export const PageHero = ({ title, text, crumb }) => (
  <section className="phero">
    <div className="pattern" />
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> / {crumb || title}</div>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  </section>
);

export const Checks = ({ items }) => (
  <ul className="list">{items.map((x) => <li key={x}><Check size={18} />{x}</li>)}</ul>
);

// Returns the public URL of /public{base}.{jpg|jpeg|png|webp} if the file exists, else null.
export const pic = (base) => {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `${base}.${ext}`))) return `${base}.${ext}`;
  }
  return null;
};
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const Visual = ({ name, scene = "quran", alt }) => {
  const src = pic(`/images/${name}`);
  return (
    <div className="visual">
      {src ? <Image src={src} alt={alt} fill sizes="(max-width:1000px) 100vw, 50vw" style={{ objectFit: "cover" }} /> : <Art scene={scene} id={name} label={alt} />}
    </div>
  );
};

// Shows the whole image at any aspect ratio (never cropped); a blurred copy fills the empty space.
export const FitImage = ({ src, alt, sizes, priority }) => (
  <>
    <Image src={src} alt="" aria-hidden fill sizes="64px" className="fit-bg" />
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="fit-fg" style={{ objectFit: "contain" }} />
  </>
);

export const BlogCard = ({ b }) => {
  const src = b.cover || pic(`/images/blog/${b.slug}`);
  return (
  <Link href={`/blog/${b.slug}`} className="card blog">
    <div className="blog-art">{src ? <FitImage src={src} alt={b.title} sizes="(max-width:640px) 100vw, 400px" /> : <Art scene={b.art} id={b.slug} label={b.title} />}</div>
    <div className="blog-body">
      <div className="blog-meta"><span className="pill">{b.category}</span><small>{fmtDate(b.date)} · {b.read}</small></div>
      <h3>{b.title}</h3>
      <p>{b.excerpt}</p>
      <span className="link">Read article <ArrowRight size={16} /></span>
    </div>
  </Link>
  );
};

export const BlogGrid = async ({ limit, skip }) => (
  <div className="grid g3">{(await getPosts()).filter((b) => b.slug !== skip).slice(0, limit).map((b) => <BlogCard key={b.slug} b={b} />)}</div>
);

export const CourseCard = ({ c }) => {
  const src = pic(`/images/courses/${c.slug}`);
  return (
    <div className={`card course ${src ? "has-img" : ""}`}>
      {src && <div className="media"><Image src={src} alt={c.name} fill sizes="(max-width:640px) 100vw, 300px" style={{ objectFit: "cover" }} /></div>}
      <div className="letter"><CourseIcon slug={c.slug} size={26} /></div>
      <h3>{c.name}</h3>
      <p>{c.short}</p>
      <div className="meta"><span className="pill">{c.level}</span><span className="pill">{c.age}</span></div>
      <Link href={`/courses/${c.slug}`} className="link">Learn more <ArrowRight size={16} /></Link>
    </div>
  );
};

export const TutorTypeCard = ({ t }) => {
  const src = pic(`/images/teachers/${t.slug}`);
  return (
    <Link href={`/teachers/${t.slug}`} className="card blog tutor-type">
      <div className="blog-art">{src ? <Image src={src} alt={t.title} fill sizes="(max-width:640px) 100vw, 560px" style={{ objectFit: "cover" }} /> : <Art scene="quran" id={`t-${t.slug}`} label={t.title} />}</div>
      <div className="blog-body">
        <span className="pill" style={{ alignSelf: "flex-start", marginBottom: 12 }}>{t.slug === "male" ? "For boys, men & families" : "For sisters & children"}</span>
        <h3>{t.title}</h3>
        <p>{t.short}</p>
        <span className="link">Meet our {t.slug} teachers <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
};

export const TutorTypes = () => (
  <div className="grid g2" style={{ maxWidth: 960, marginInline: "auto" }}>{tutorTypes.map((t) => <TutorTypeCard key={t.slug} t={t} />)}</div>
);

export const Qualifications = () => (
  <div className="grid g4">{qualifications.map(([t, d]) => <div className="card" key={t}><div className="icon"><ShieldCheck size={24} /></div><h3>{t}</h3><p>{d}</p></div>)}</div>
);

export const CourseGrid = ({ limit }) => (
  <div className="grid g4">{courses.slice(0, limit).map((c) => <CourseCard key={c.slug} c={c} />)}</div>
);

export const Faq = ({ items = faqs }) => (
  <div className="faq">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
);

export const CtaBand = () => (
  <section className="wrap" style={{ marginTop: 100 }}>
    <div className="band">
      <div className="pattern" />
      <div>
        <h2>Begin your Quran journey today</h2>
        <p>Your first class is free. Meet your tutor before you commit to anything.</p>
      </div>
      <div className="cta" style={{ marginTop: 0 }}>
        <Link href="/free-trial" className="btn btn-gold">Book Free Trial <ArrowRight size={18} /></Link>
        <a href={`https://wa.me/${WA}`} target="_blank" className="btn btn-wa"><WaIcon /> WhatsApp</a>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="fgrid">
        <div>
          <Logo />
          <p style={{ margin: "18px 0", maxWidth: 300 }}>Live one-on-one Quran classes with certified male and female tutors, for students worldwide.</p>
        </div>
        <div>
          <h4>Courses</h4>
          <ul>{courses.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Academy</h4>
          <ul>{[["/about", "About Us"], ["/teachers", "Our Teachers"], ["/fee-structure", "Fee Structure"], ["/blog", "Blog"], ["/faqs", "FAQs"], ["/free-trial", "Free Trial"], ["/contact", "Contact"]].map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Get in Touch</h4>
          <ul>
            <li className="fcontact"><Mail size={16} /> {EMAIL}</li>
            <li className="fcontact"><Phone size={16} /> {PHONE}</li>
            <li className="fcontact"><MapPin size={16} /> Online, worldwide</li>
          </ul>
        </div>
      </div>
      <div className="fbot">
        <span>© {new Date().getFullYear()} Al-Najm Quran Academy. All rights reserved.</span>
        <span className="ar" style={{ color: "var(--gold)" }}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
      </div>
    </div>
  </footer>
);

export const Fab = () => (
  <a className="fab" href={`https://wa.me/${WA}`} target="_blank" aria-label="Chat on WhatsApp"><WaIcon size={30} /></a>
);
