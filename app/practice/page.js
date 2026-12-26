"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, RotateCcw, ArrowRight } from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import { questions } from "@/data/questions";
import { calculateResults, DIFFICULTIES } from "@/lib/quizUtils";
import QuizQuestion from "@/components/QuizQuestion";
import SearchBar from "@/components/SearchBar";
import ProgressBar from "@/components/ProgressBar";

function PracticeContent() {
  const searchParams = useSearchParams();
  const [subject, setSubject] = useState(searchParams.get("subject") || "react-development");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [search, setSearch] = useState("");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const activeSubject = getSubjectById(subject);
  const subjectTopics = useMemo(() => {
    return Array.from(
      new Set(
        questions
          .filter((item) => item.subjectId === subject)
          .map((item) => ({ id: item.topicId, title: item.topicTitle }))
          .map((item) => JSON.stringify(item))
      )
    ).map((json) => JSON.parse(json));
  }, [subject]);

  // Combine all filters + search.
  const filteredQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return questions.filter((item) => {
      const matchesSubject = item.subjectId === subject;
      const matchesTopic = topic === "all" || item.topicId === topic;
      const matchesDifficulty = difficulty === "all" || item.difficulty === difficulty;
      const matchesSearch =
        !term ||
        `${item.question} ${item.topicTitle} ${item.options.join(" ")}`.toLowerCase().includes(term);
      return matchesSubject && matchesTopic && matchesDifficulty && matchesSearch;
    });
  }, [subject, topic, difficulty, search]);

  const answeredCount = filteredQuestions.filter(
    (item) => answers[item.id] !== undefined
  ).length;
  const result = submitted ? calculateResults(filteredQuestions, answers) : null;

  function handleSubjectChange(newSubject) {
    setSubject(newSubject);
    setTopic("all");
    setAnswers({});
    setSubmitted(false);
  }

  function handleFilterChange(setter, value) {
    setter(value);
    setAnswers({});
    setSubmitted(false);
  }

  function handleSelect(questionId, optionIndex) {
    if (submitted) return;
    setAnswers((previous) => ({ ...previous, [questionId]: optionIndex }));
  }

  function handleSubmit() {
    if (filteredQuestions.length === 0) return;
    setSubmitted(true);
  }

  function handleReset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
            Self-Practice
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Practice Questions
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Work through original multiple-choice questions, submit your answers
            for automatic marking, and read explanations for every question.
          </p>
        </div>
        <Link
          href="/quiz"
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Take a timed quiz <ArrowRight size={16} />
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
        <div>
          <label htmlFor="practice-subject" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Subject
          </label>
          <select
            id="practice-subject"
            value={subject}
            onChange={(event) => handleSubjectChange(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700"
          >
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="practice-topic" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Topic
          </label>
          <select
            id="practice-topic"
            value={topic}
            onChange={(event) => handleFilterChange(setTopic, event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700"
          >
            <option value="all">All topics</option>
            {subjectTopics.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="practice-difficulty" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Difficulty
          </label>
          <select
            id="practice-difficulty"
            value={difficulty}
            onChange={(event) => handleFilterChange(setDifficulty, event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700"
          >
            <option value="all">All levels</option>
            {DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <SearchBar
            value={search}
            onChange={(value) => handleFilterChange(setSearch, value)}
            placeholder="Search question text, topic, or options..."
          />
        </div>
      </div>

      {/* Status bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <p className="text-sm font-medium text-slate-700">
          {activeSubject?.name} &bull; {filteredQuestions.length} question
          {filteredQuestions.length === 1 ? "" : "s"} &bull; {answeredCount} answered
        </p>
        {!submitted && filteredQuestions.length > 0 && (
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <ClipboardCheck size={17} /> Submit Answers
          </button>
        )}
        {submitted && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <RotateCcw size={16} /> Try Again
          </button>
        )}
      </div>

      {filteredQuestions.length > 0 && !submitted && (
        <div className="mt-4 max-w-md">
          <ProgressBar
            value={(answeredCount / filteredQuestions.length) * 100}
            label={`${answeredCount} of ${filteredQuestions.length} answered`}
          />
        </div>
      )}

      {/* Result summary */}
      {result && (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-blue-900" />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-blue-950">Practice Results</h2>
              <p className="mt-1 text-sm text-blue-900">{result.feedback}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <span className="rounded-lg bg-white px-3.5 py-2 font-semibold text-slate-900">
                  Total: {result.total}
                </span>
                <span className="rounded-lg bg-emerald-100 px-3.5 py-2 font-semibold text-emerald-900">
                  Correct: {result.correct}
                </span>
                <span className="rounded-lg bg-red-100 px-3.5 py-2 font-semibold text-red-900">
                  Incorrect: {result.incorrect}
                </span>
                <span className="rounded-lg bg-blue-900 px-3.5 py-2 font-semibold text-white">
                  Score: {result.percentage}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Questions */}
      {filteredQuestions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="font-semibold text-slate-900">No questions match these filters</p>
          <p className="mt-2 text-sm text-slate-500">
            Try a different topic, difficulty, or keyword. More questions can be
            added in <code className="rounded bg-slate-100 px-1">data/questions.js</code>.
          </p>
          <button
            type="button"
            onClick={() => {
              setTopic("all");
              setDifficulty("all");
              setSearch("");
              setAnswers({});
              setSubmitted(false);
            }}
            className="mt-5 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {filteredQuestions.map((question, index) => (
            <QuizQuestion
              key={question.id}
              question={question}
              index={index}
              total={filteredQuestions.length}
              selectedIndex={answers[question.id]}
              onSelect={(optionIndex) => handleSelect(question.id, optionIndex)}
              showResult={submitted}
            />
          ))}
        </div>
      )}

      {submitted && filteredQuestions.length > 0 && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <RotateCcw size={16} /> Reset and practise again
          </button>
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-slate-600">
          Loading practice questions...
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
