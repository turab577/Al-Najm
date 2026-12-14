import { PageHero, Head, CourseGrid, CtaBand } from "../components/ui";

export const metadata = { title: "Online Quran Courses" };

export default function Courses() {
  return (
    <>
      <PageHero title="Our Courses" text="Structured online Quran courses for kids and adults at every level, each taught one-on-one by a certified tutor." />
      <section className="sec">
        <div className="wrap">
          <Head center eyebrow="All Courses" title="Choose your <span>learning path</span>" lead="Not sure where to start? Book a free trial and your tutor will assess your level and recommend the right course." />
          <CourseGrid />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
