"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  BookOpen,
  ArrowRight,
  X,
  Eye,
} from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import { getLessonsBySubject } from "@/data/lessons";
import { materials } from "@/data/materials";
import { getCompletedLessons, getAdminMaterials } from "@/lib/storage";
import SearchBar from "@/components/SearchBar";

function MaterialsContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "all";

  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [adminMaterials, setAdminMaterials] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCompletedLessons(getCompletedLessons());
      setAdminMaterials(getAdminMaterials());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Merge built-in PDF study guides with study notes uploaded by the admin.
  const allMaterials = [...adminMaterials, ...materials];

  // Keep topic filter valid when the subject changes.
  function handleSubjectChange(subjectId) {
    setSelectedSubject(subjectId);
    setSelectedTopic("all");
  }

  const term = search.trim().toLowerCase();

  const filteredMaterials = allMaterials.filter((item) => {
    const matchesSubject = selectedSubject === "all" || item.subjectId === selectedSubject;
    const matchesTopic = selectedTopic === "all" || item.topicId === selectedTopic;
    const subject = getSubjectById(item.subjectId);
    const matchesSearch =
      !term ||
      `${item.title} ${item.description} ${subject?.name || ""}`.toLowerCase().includes(term);
    return matchesSubject && matchesTopic && matchesSearch;
  });

  const activeSubject = selectedSubject === "all" ? null : getSubjectById(selectedSubject);
  const visibleTopics = activeSubject
    ? activeSubject.topics
    : subjects.flatMap((subject) =>
        subject.topics.map((topic) => ({ ...topic, subjectName: subject.name }))
      );

  // Lessons shown for the chosen subject (or all lessons when "all" is selected).
  const visibleLessons = (activeSubject
    ? getLessonsBySubject(activeSubject.id)
    : subjects.flatMap((subject) => getLessonsBySubject(subject.id))
  ).filter((lesson) => {
    const matchesTopic = selectedTopic === "all" || lesson.topicId === selectedTopic;
    const matchesSearch =
      !term ||
      `${lesson.title} ${lesson.summary} ${lesson.topicTitle}`.toLowerCase().includes(term);
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
          Study Library
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Learning Materials
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Browse downloadable PDF study guides and open individual lessons by
          subject or topic. Search works together with both filters.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="material-subject" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Subject
            </label>
            <select
              id="material-subject"
              value={selectedSubject}
              onChange={(event) => handleSubjectChange(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All subjects</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="material-topic" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Topic
            </label>
            <select
              id="material-topic"
              value={selectedTopic}
              onChange={(event) => setSelectedTopic(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All topics</option>
              {visibleTopics.map((topic) => (
                <option key={`${topic.subjectName || selectedSubject}-${topic.id}`} value={topic.id}>
                  {topic.title}{topic.subjectName ? ` (${topic.subjectName})` : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search guides or lessons by title, subject or keyword..."
        />
      </div>

      {/* PDF Documents */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Downloadable PDF Guides</h2>
            <p className="mt-1 text-sm text-slate-600">
              {filteredMaterials.length} document{filteredMaterials.length === 1 ? "" : "s"} found
            </p>
          </div>
          <p className="text-xs text-amber-800">
            Original study guides — not official examination papers
          </p>
        </div>

        {filteredMaterials.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="font-semibold text-slate-900">No materials match your filters</p>
            <button
              type="button"
              onClick={() => {
                setSelectedSubject("all");
                setSelectedTopic("all");
                setSearch("");
              }}
              className="mt-4 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMaterials.map((material) => {
              const subject = getSubjectById(material.subjectId);
              return (
                <article
                  key={material.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
                      <FileText size={22} />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      PDF
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-blue-800">
                    {subject?.name}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">
                    {material.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {material.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPreview(material)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Eye size={15} /> View PDF
                    </button>
                    <a
                      href={material.fileName}
                      download={material.createdBy ? `${material.title}.pdf` : `${material.subjectId}-study-guide.pdf`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Download size={15} /> Download
                    </a>
                    <a
                      href={material.fileName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-blue-900 hover:underline"
                      aria-label={`Open ${material.title} in a new tab`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Lessons for selected subject */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {activeSubject ? `${activeSubject.name} Lessons` : "Lessons Across All Subjects"}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {visibleLessons.length} lesson{visibleLessons.length === 1 ? "" : "s"} available &mdash; open a lesson to read notes and exercises
            </p>
          </div>
          {activeSubject && (
            <Link
              href={`/subjects/${activeSubject.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-900 hover:underline"
            >
              Subject overview <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {visibleLessons.length === 0 ? (
          <p className="mt-5 rounded-xl bg-white p-6 text-sm text-slate-500">
            No lessons match the current filters.
          </p>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLessons.slice(0, 18).map((lesson) => {
              const subject = getSubjectById(lesson.subjectId);
              const done = completedLessons.includes(lesson.id);
              return (
                <Link
                  key={lesson.id}
                  href={`/lessons/${lesson.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 hover:border-blue-300 hover:bg-blue-50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-blue-800">
                      {subject?.name} &bull; {lesson.topicTitle}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-sm font-medium text-slate-900">
                      <BookOpen size={15} className="shrink-0 text-blue-900" />
                      <span className="truncate">{lesson.title}</span>
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-slate-500">
                    {done ? "Completed" : `${lesson.readMinutes} min`}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
        {visibleLessons.length > 18 && (
          <p className="mt-3 text-xs text-slate-500">
            Showing the first 18 lessons. Narrow your subject or topic filter to see more.
          </p>
        )}
      </section>

      {/* In-platform PDF viewer */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
        >
          <div className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{preview.title}</p>
                <p className="text-xs text-slate-500">PDF viewer</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={preview.fileName}
                  download={preview.createdBy ? `${preview.title}.pdf` : `${preview.subjectId}-study-guide.pdf`}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Download size={14} /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
                  aria-label="Close PDF viewer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <iframe
              src={preview.fileName}
              title={preview.title}
              className="h-full w-full flex-1"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function MaterialsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-600">
          Loading learning materials...
        </div>
      }
    >
      <MaterialsContent />
    </Suspense>
  );
}
