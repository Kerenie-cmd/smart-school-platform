"use client";

import { useEffect, useState } from "react";
import { subjects, SUBJECT_CATEGORIES } from "@/data/subjects";
import { getLessonsBySubject } from "@/data/lessons";
import { getCompletedLessons } from "@/lib/storage";
import SubjectCard from "@/components/SubjectCard";
import SearchBar from "@/components/SearchBar";

export default function SubjectsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setCompletedLessons(getCompletedLessons()), 0);
    return () => clearTimeout(timer);
  }, []);

  // Search and filter work together: a subject must match BOTH conditions.
  const term = search.trim().toLowerCase();
  const filteredSubjects = subjects.filter((subject) => {
    const matchesCategory = category === "all" || subject.category === category;
    const searchableText = [
      subject.name,
      subject.code,
      subject.description,
      ...subject.topics.flatMap((topic) => [topic.title, ...topic.subtopics]),
    ]
      .join(" ")
      .toLowerCase();
    return matchesCategory && (!term || searchableText.includes(term));
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
            Explore
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            All Subjects
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Choose a subject to browse its topics, lessons, notes, examples, and
            practice opportunities.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500">
          {filteredSubjects.length} of {subjects.length} subjects
        </p>
      </div>

      {/* Search and category filters */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_auto]">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search subjects, codes, topics or subtopics..."
        />
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "general", label: "General & Academic" },
            { value: "technology", label: "Programming & Tech" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setCategory(option.value)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                category === option.value
                  ? "bg-blue-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-base font-semibold text-slate-900">No subjects found</p>
          <p className="mt-2 text-sm text-slate-500">
            Try a different keyword or reset the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
            className="mt-5 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Clear filters
          </button>
        </div>
      ) : (
        ["general", "technology"].map((cat) => {
          const group = filteredSubjects.filter((subject) => subject.category === cat);
          if (group.length === 0) return null;
          return (
            <section key={cat} className="mt-10">
              <h2 className="text-xl font-semibold text-slate-900">
                {SUBJECT_CATEGORIES[cat]}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.map((subject) => {
                  const subjectLessons = getLessonsBySubject(subject.id);
                  const done = subjectLessons.filter((lesson) =>
                    completedLessons.includes(lesson.id)
                  ).length;
                  return (
                    <SubjectCard
                      key={subject.id}
                      subject={subject}
                      lessonCount={subjectLessons.length}
                      completedCount={done}
                    />
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
