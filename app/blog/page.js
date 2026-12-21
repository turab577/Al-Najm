import { PageHero, BlogGrid, CtaBand } from "../components/ui";

export const metadata = { title: "Blog", description: "Articles on Quran learning, Tajweed, Hifz and Islamic parenting.", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <>
      <PageHero title="Our Blog" text="Guides, tips and reflections to support your Quran learning journey." crumb="Blog" />
      <section className="sec"><div className="wrap"><BlogGrid /></div></section>
      <CtaBand />
    </>
  );
}
