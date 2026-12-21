import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Tag } from "lucide-react";
import { fmtDate } from "../../lib/blogs";
import { getPost, getPosts } from "../../lib/articles";
import { cleanHtml } from "../../lib/html";
import { BlogGrid, CtaBand, Head, pic, FitImage } from "../../components/ui";
import Art from "../../components/Art";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Every article (built-in + published from admin) is pre-rendered to static HTML at build time.
// Articles published later are server-rendered on their first visit and cached, so crawlers
// always receive the full article text in the HTML. No client-side fetching.
export async function generateStaticParams() {
  return (await getPosts()).map((b) => ({ slug: b.slug }));
}

const coverOf = (b) => b.cover || pic(`/images/blog/${b.slug}`);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = await getPost(slug);
  if (!b) return {};
  const img = coverOf(b) || "/opengraph-image.jpg";
  return {
    title: b.title,
    description: b.excerpt,
    alternates: { canonical: `/blog/${b.slug}` },
    openGraph: { type: "article", title: b.title, description: b.excerpt, url: `/blog/${b.slug}`, images: [img], publishedTime: b.date, modifiedTime: b.updated || b.date, section: b.category },
    twitter: { card: "summary_large_image", title: b.title, description: b.excerpt, images: [img] },
  };
}

const Block = ([type, a, b]) => {
  if (type === "h") return <h2 key={a}>{a}</h2>;
  if (type === "ul") return <ul key={a[0]}>{a.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (type === "quote") return <blockquote key={a}>"{a}"<cite>{b}</cite></blockquote>;
  return <p key={a}>{a}</p>;
};

export default async function Post({ params }) {
  const { slug } = await params;
  const b = await getPost(slug);
  if (!b) notFound();
  const cover = coverOf(b);
  const abs = (u) => (u?.startsWith("http") ? u : `${SITE}${u || "/opengraph-image.jpg"}`);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: b.title, description: b.excerpt, image: [abs(cover)],
    datePublished: b.date, dateModified: b.updated || b.date, articleSection: b.category,
    mainEntityOfPage: `${SITE}/blog/${b.slug}`,
    author: { "@type": "Organization", name: "Al-Najm Quran Academy", url: SITE },
    publisher: { "@type": "Organization", name: "Al-Najm Quran Academy", logo: { "@type": "ImageObject", url: `${SITE}/logo.png` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="phero">
        <div className="pattern" />
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {b.category}</div>
          <h1 style={{ maxWidth: 860, marginInline: "auto" }}>{b.title}</h1>
          <div className="postmeta">
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Tag size={15} /> {b.category}</span>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><CalendarDays size={15} /> <time dateTime={b.date}>{fmtDate(b.date)}</time></span>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Clock size={15} /> {b.read}</span>
          </div>
        </div>
      </section>
      <section className="sec">
        <article className="wrap post">
          <div className="cover">{cover ? <FitImage src={cover} alt={b.title} priority sizes="(max-width:820px) 100vw, 780px" /> : <Art scene={b.art} id={`c-${b.slug}`} label={b.title} />}</div>
          {b.html ? <div className="rich" dangerouslySetInnerHTML={{ __html: cleanHtml(b.html) }} /> : (b.body || []).map(Block)}
        </article>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head center eyebrow="Keep Reading" title="More <span>articles</span>" />
          <BlogGrid limit={3} skip={b.slug} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
