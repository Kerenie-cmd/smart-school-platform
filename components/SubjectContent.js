"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Target,
} from "lucide-react";
import { getLessonsBySubject } from "@/data/lessons";
import { getCompletedLessons } from "@/lib/storage";
import LessonCard from "@/components/LessonCard";
import ProgressBar from "@/components/ProgressBar";

// Client Component: reads saved progress from localStorage and filters lessons.
export default function SubjectContent({ subject }) {
  const [completedLessons, setCompletedLessons] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setCompletedLessons(getCompletedLessons()), 0);
    return () => clearTimeout(timer);
  }, []);

  const subjectLessons = getLessonsBySubject(subject.id);
  const completedCount = subjectLessons.filter((lesson) =>
    completedLessons.includes(lesson.id)
  ).length;
  const percentage =
    subjectLessons.length > 0
      ? Math.round((completedCount / subjectLessons.length) * 100)
      : 0;

  const term = search.trim().toLowerCase();
  const visibleLessons = subjectLessons.filter((lesson) => {
    const matchesTopic = selectedTopic === "all" || lesson.topicId === selectedTopic;
    const matchesSearch =
      !term ||
      `${lesson.title} ${lesson.summary} ${lesson.topicTitle}`.toLowerCase().includes(term);
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-900 hover:underline"
      >
        <ArrowLeft size={16} /> Back to all subjects
      </Link>

      {/* Header */}
      <div className="mt-5 grid gap-6 rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 p-6 text-white sm:p-8 lg:grid-cols-[1fr_320px]">
        <div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            {subject.code}
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{subject.name}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            {subject.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/quiz?subject=${subject.id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-50"
            >
              Take a Quiz <ArrowRight size={16} />
            </Link>
            <Link
              href={`/practice?subject=${subject.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Practice Questions
            </Link>
          </div>
        </div>

        <div className="rounded-xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm font-semibold text-white">Your Subject Progress</p>
          <p className="mt-1 text-xs text-blue-200">
            {completedCount} of {subjectLessons.length} lessons completed
          </p>
          <div className="mt-4">
            <ProgressBar value={percentage} label="Completion" color="bg-sky-300" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-white/10 py-3">
              <p className="text-xl font-bold">{subject.topics.length}</p>
              <p className="text-xs text-blue-200">Topics</p>
            </div>
            <div className="rounded-lg bg-white/10 py-3">
              <p className="text-xl font-bold">{subjectLessons.length}</p>
              <p className="text-xs text-blue-200">Lessons</p>
            </div>
          </div>
        </div>
      </div>

      {/* Learning objectives */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Target size={20} className="text-blue-900" />
          <h2 className="text-lg font-semibold text-slate-900">Learning Objectives</h2>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {subject.objectives.map((objective) => (
            <li key={objective} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Topics and lessons */}
      <section className="mt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Topics &amp; Lessons</h2>
            <p className="mt-1 text-sm text-slate-600">
              Filter by topic or search lesson titles and summaries.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Showing {visibleLessons.length} of {subjectLessons.length} lessons
          </p>
        </div>

        {/* Topic pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTopic("all")}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              selectedTopic === "all"
                ? "bg-blue-900 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            All topics
          </button>
          {subject.topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                selectedTopic === topic.id
                  ? "bg-blue-900 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>

        <div className="mt-4 max-w-md">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search lessons in this subject..."
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {visibleLessons.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="font-semibold text-slate-900">No lessons match your filter</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTopic("all");
                setSearch("");
              }}
              className="mt-4 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                subjectId={subject.id}
                completed={completedLessons.includes(lesson.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Topic outline + resources */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <BookOpen size={20} className="text-blue-900" />
            <h2 className="text-lg font-semibold text-slate-900">Topic Outline</h2>
          </div>
          <ul className="mt-4 space-y-4">
            {subject.topics.map((topic, index) => (
              <li key={topic.id} className="border-l-2 border-blue-100 pl-4">
                <p className="text-sm font-semibold text-slate-900">
                  {index + 1}. {topic.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {topic.subtopics.join(" • ")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-blue-900" />
            <h2 className="text-lg font-semibold text-slate-900">Learning Resources</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {subject.resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-medium text-blue-900 hover:border-blue-200 hover:bg-blue-50"
                >
                  <span>{resource.title}</span>
                  <ExternalLink size={15} />
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={`/materials?subject=${subject.id}`}
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-900 hover:underline"
          >
            View learning materials for this subject <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </div>
  );
}
