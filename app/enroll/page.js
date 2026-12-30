import { PageHero } from "../components/ui";
import EnrollForm from "../components/EnrollForm";

export const metadata = { title: "Enroll", alternates: { canonical: "/enroll" } };

export default async function Enroll({ searchParams }) {
  const sp = await searchParams;
  const plan = typeof sp?.plan === "string" ? sp.plan : "popular";
  const students = Math.min(Math.max(parseInt(sp?.students, 10) || 1, 1), 8);
  return (
    <>
      <PageHero title="Enroll in Classes" text="Add your details and your students, choose how you'd like to pay, and you're ready to start." />
      <section className="sec">
        <div className="wrap">
          <EnrollForm initialPlan={plan} initialStudents={students} />
        </div>
      </section>
    </>
  );
}
