import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";

// Reusable card: the parent page passes a subject object and its progress as props.
export default function SubjectCard({ subject, lessonCount = 0, completedCount = 0 }) {
  const percentage =
    lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;

  return (
    <Link
      href={`/subjects/${subject.id}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-bold ${subject.color}`}
        >
          <BookOpen size={21} />
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          {subject.code}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-blue-900">
        {subject.name}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {subject.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Layers size={14} /> {subject.topics.length} topics
        </span>
        <span className="inline-flex items-center gap-1">
          <BookOpen size={14} /> {lessonCount} lessons
        </span>
      </div>

      <div className="mt-4">
        <ProgressBar
          value={percentage}
          label={`${completedCount}/${lessonCount} completed`}
          showLabel={lessonCount > 0}
        />
      </div>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-900">
        Open subject <ArrowRight size={15} />
      </span>
    </Link>
  );
}
