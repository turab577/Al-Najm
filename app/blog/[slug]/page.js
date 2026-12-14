import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Tag } from "lucide-react";
import { blogs, fmtDate } from "../../lib/blogs";
import Image from "next/image";
import { BlogGrid, CtaBand, Head, pic } from "../../components/ui";
import Art from "../../components/Art";

export const generateStaticParams = () => blogs.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  return b ? { title: b.title, description: b.excerpt } : {};
}

const Block = ([type, a, b]) => {
  if (type === "h") return <h2 key={a}>{a}</h2>;
  if (type === "ul") return <ul key={a[0]}>{a.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (type === "quote") return <blockquote key={a}>"{a}"<cite>{b}</cite></blockquote>;
  return <p key={a}>{a}</p>;
};

export default async function Post({ params }) {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  if (!b) notFound();
  return (
    <>
      <section className="phero">
        <div className="pattern" />
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {b.category}</div>
          <h1 style={{ maxWidth: 860, marginInline: "auto" }}>{b.title}</h1>
          <div className="postmeta">
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Tag size={15} /> {b.category}</span>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><CalendarDays size={15} /> {fmtDate(b.date)}</span>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Clock size={15} /> {b.read}</span>
          </div>
        </div>
      </section>
      <section className="sec">
        <article className="wrap post">
          <div className="cover">{pic(`/images/blog/${b.slug}`) ? <Image src={pic(`/images/blog/${b.slug}`)} alt={b.title} fill priority sizes="780px" style={{ objectFit: "cover" }} /> : <Art scene={b.art} id={`c-${b.slug}`} label={b.title} />}</div>
          {b.body.map(Block)}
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
