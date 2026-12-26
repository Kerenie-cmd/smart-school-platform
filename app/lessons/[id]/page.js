"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  ListChecks,
  Target,
} from "lucide-react";
import { getLessonById, getAdjacentLessons } from "@/data/lessons";
import { getSubjectById } from "@/data/subjects";
import { getCompletedLessons, markLessonCompleted, addActivity } from "@/lib/storage";

export default function LessonPage() {
  const params = useParams();
  const lesson = getLessonById(params.id);
  const subject = lesson ? getSubjectById(lesson.subjectId) : null;
  const adjacent = lesson ? getAdjacentLessons(lesson) : { previous: null, next: null };

  const [completed, setCompleted] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCompleted(getCompletedLessons().includes(params.id));
    }, 0);
    return () => clearTimeout(timer);
  }, [params.id]);

  if (!lesson || !subject) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Lesson not found</h1>
        <p className="mt-3 text-slate-600">This lesson does not exist in the catalogue.</p>
        <Link
          href="/subjects"
          className="mt-6 inline-block rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse subjects
        </Link>
      </div>
    );
  }

  function handleComplete() {
    markLessonCompleted(lesson.id);
    addActivity({
      type: "lesson",
      description: `Completed lesson: ${lesson.title}`,
    });
    setCompleted(true);
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/subjects/${subject.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-900 hover:underline"
        >
          <ArrowLeft size={16} /> Back to {subject.name}
        </Link>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
          {lesson.readMinutes} min read
        </span>
      </div>

      <header className="mt-5 rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          {subject.name} &bull; {lesson.topicTitle}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
          {lesson.summary}
        </p>
      </header>

      {/* Objectives */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Target size={19} className="text-blue-900" />
          <h2 className="text-lg font-semibold text-slate-900">In this topic you will learn</h2>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {lesson.objectives.map((objective) => (
            <li
              key={objective}
              className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-900" />
              {objective}
            </li>
          ))}
        </ul>
      </section>

      {/* Study notes */}
      <section className="mt-6 space-y-5">
        {lesson.notes.map((note, index) => (
          <article
            key={note.heading}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-900">
                {index + 1}
              </span>
              <h2 className="text-lg font-semibold text-slate-900">{note.heading}</h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700 sm:text-base">
              {note.body.split("\n").map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Practical example */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Code2 size={19} className="text-blue-900" />
          <h2 className="text-lg font-semibold text-slate-900">{lesson.example.title}</h2>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm leading-7 text-slate-100">
          <code>{lesson.example.code}</code>
        </pre>
      </section>

      {/* Exercise + completion */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-center gap-2 text-amber-900">
            <ListChecks size={19} />
            <h2 className="text-lg font-semibold">Exercise</h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-amber-950">{lesson.exercise}</p>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <Lightbulb size={19} className="text-blue-900" />
              <h2 className="text-lg font-semibold text-slate-900">Finish this lesson</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Marking this lesson as completed saves your progress in this browser
              and updates your dashboard.
            </p>
          </div>
          <button
            type="button"
            onClick={handleComplete}
            disabled={completed}
            className={`mt-5 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${
              completed
                ? "bg-emerald-50 text-emerald-800"
                : "bg-blue-900 text-white hover:bg-blue-800"
            }`}
          >
            <CheckCircle2 size={18} />
            {completed ? "Lesson completed" : "Mark as completed"}
          </button>
          {saved && (
            <p className="mt-2 text-center text-xs text-emerald-700">
              Saved! Your progress will remain after refreshing.
            </p>
          )}
        </section>
      </div>

      {/* Resources */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <BookOpen size={19} className="text-blue-900" />
          <h2 className="text-lg font-semibold text-slate-900">Further Resources</h2>
        </div>
        <ul className="mt-4 space-y-2">
          {lesson.resources.map((resource) => (
            <li key={resource.url}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-900 hover:underline"
              >
                {resource.title} <ExternalLink size={14} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Previous / Next */}
      <nav className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
        {adjacent.previous ? (
          <Link
            href={`/lessons/${adjacent.previous.id}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:border-blue-300"
          >
            <ArrowLeft size={16} /> {adjacent.previous.title}
          </Link>
        ) : (
          <span />
        )}
        {adjacent.next && (
          <Link
            href={`/lessons/${adjacent.next.id}`}
            className="inline-flex items-center justify-end gap-2 rounded-lg bg-blue-900 px-4 py-3 text-sm font-medium text-white hover:bg-blue-800"
          >
            Next: {adjacent.next.title} <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </div>
  );
}
