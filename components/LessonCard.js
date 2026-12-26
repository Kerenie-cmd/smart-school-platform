import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";

export default function LessonCard({ lesson, subjectId, completed = false }) {
  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
          <BookOpen size={18} />
        </span>
        {completed ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 size={13} /> Completed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            <Clock size={13} /> {lesson.readMinutes || 8} min
          </span>
        )}
      </div>

      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-blue-800">
        {lesson.topicTitle || "Topic"}
      </p>
      <h3 className="mt-1 text-base font-semibold text-slate-900 group-hover:text-blue-900">
        {lesson.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{lesson.summary}</p>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-900">
        Open lesson <ArrowRight size={14} />
      </span>
      {subjectId && <span className="sr-only">Subject: {subjectId}</span>}
    </Link>
  );
}
