import { notFound } from "next/navigation";
import { getSubjectById, subjects } from "@/data/subjects";
import SubjectContent from "@/components/SubjectContent";

// This is a Server Component (no "use client").
// Next.js passes the dynamic [id] segment to the page through `params`.
// In Next.js 15+, params is a Promise and must be awaited.
export default async function SubjectDetailPage({ params }) {
  const { id } = await params;
  const subject = getSubjectById(id);

  if (!subject) notFound();

  return <SubjectContent subject={subject} allSubjects={subjects} />;
}

// Pre-generate the 10 subject routes at build time.
export function generateStaticParams() {
  return subjects.map((subject) => ({ id: subject.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const subject = getSubjectById(id);
  return {
    title: subject ? `${subject.name} | Smart School` : "Subject | Smart School",
    description: subject?.description || "Subject details",
  };
}
