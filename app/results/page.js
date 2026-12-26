"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
  HelpCircle,
} from "lucide-react";
import { getQuizResults } from "@/lib/storage";
import ProgressBar from "@/components/ProgressBar";

function ResultsContent() {
  const searchParams = useSearchParams();
  const resultId = searchParams.get("resultId");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const all = getQuizResults();
      const found = resultId
        ? all.find((item) => item.id === resultId)
        : all[0];
      setResult(found || null);
      setLoading(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [resultId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-600">
        Loading your results...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">No quiz result found</h1>
        <p className="mt-3 text-sm text-slate-600">
          Complete a quiz first, and your automatic marking result will appear here.
        </p>
        <Link
          href="/quiz"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Start a quiz <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 p-6 text-white sm:p-8">
        <div className="flex items-center gap-2 text-sky-300">
          <Award size={20} />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Quiz Result
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-bold">{result.subjectName}</h1>
        <p className="mt-1 text-sm text-blue-200">{result.topicTitle}</p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
          {result.feedback}
        </p>
        {result.createdAt && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-blue-300">
            <Clock size={14} /> {new Date(result.createdAt).toLocaleString()}
            {result.timeTakenSeconds !== null && result.timeTakenSeconds !== undefined
              ? ` • Time used: ${result.timeTakenSeconds}s`
              : ""}
          </p>
        )}
      </div>

      {/* Score summary */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard label="Total Questions" value={result.total} tone="text-slate-900" />
        <SummaryCard label="Correct Answers" value={result.correct} tone="text-emerald-700" />
        <SummaryCard label="Incorrect Answers" value={result.incorrect} tone="text-red-700" />
        <SummaryCard label="Percentage" value={`${result.percentage}%`} tone="text-blue-900" />
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <ProgressBar
          value={result.percentage}
          label="Final score"
          color={result.percentage >= 50 ? "bg-emerald-600" : "bg-red-600"}
        />
        <p className="mt-4 text-xs text-slate-500">
          Formula: ({result.correct} correct ÷ {result.total} total) × 100 ={" "}
          <strong>{result.percentage}%</strong>
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/quiz?subject=${result.subjectId}`}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <RotateCcw size={16} /> Try another quiz
        </Link>
        <Link
          href="/progress"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          View progress <ArrowRight size={16} />
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Dashboard
        </Link>
      </div>

      {/* Review answers */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">Answer Review</h2>
        <p className="mt-1 text-sm text-slate-600">
          Green indicates a correct response; red indicates an incorrect or
          unanswered question.
        </p>

        <div className="mt-5 space-y-4">
          {result.details.map((item, index) => (
            <article
              key={item.questionId}
              className={`rounded-2xl border p-5 shadow-sm ${
                item.isCorrect
                  ? "border-emerald-200 bg-white"
                  : "border-red-200 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                  {index + 1}. {item.question}
                </h3>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    item.isCorrect
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  {item.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {item.isCorrect ? "Correct" : item.isAnswered ? "Incorrect" : "Unanswered"}
                </span>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-900">
                  <p className="font-semibold">Your answer</p>
                  <p className="mt-1">
                    {item.isAnswered
                      ? `${String.fromCharCode(65 + item.selectedIndex)}. ${item.options[item.selectedIndex]}`
                      : "No answer selected"}
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                  <p className="font-semibold">Correct answer</p>
                  <p className="mt-1">
                    {String.fromCharCode(65 + item.correctIndex)}. {item.options[item.correctIndex]}
                  </p>
                </div>
              </div>

              {item.explanation && (
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs leading-6 text-slate-700">
                  <HelpCircle size={15} className="mt-0.5 shrink-0 text-blue-900" />
                  <span>{item.explanation}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ label, value, tone }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className={`text-2xl font-bold ${tone}`}>{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-600">
          Loading results...
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
