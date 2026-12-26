"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Target,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import { getLessonsBySubject, getLessonById } from "@/data/lessons";
import {
  getCurrentUser,
  getCompletedLessons,
  getQuizResults,
} from "@/lib/storage";
import ProgressBar from "@/components/ProgressBar";

export default function ProgressPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizResults, setQuizResults] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentUser = getCurrentUser();
      if (!currentUser) {
        router.replace("/login");
        return;
      }
      if (currentUser.role === "admin") {
        router.replace("/admin/dashboard");
        return;
      }
      setUser(currentUser);
      setCompletedLessons(getCompletedLessons());
      setQuizResults(getQuizResults());
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [router]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-600">Loading your progress...</p>
      </div>
    );
  }

  const totalLessons = subjects.reduce(
    (sum, subject) => sum + getLessonsBySubject(subject.id).length,
    0
  );
  const overallPercentage = Math.round((completedLessons.length / totalLessons) * 100);
  const averageScore =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce((sum, result) => sum + result.percentage, 0) /
            quizResults.length
        )
      : 0;
  const bestScore =
    quizResults.length > 0
      ? Math.max(...quizResults.map((result) => result.percentage))
      : 0;

  // Average quiz score per subject to identify where more practice is needed.
  const subjectStats = subjects.map((subject) => {
    const subjectLessons = getLessonsBySubject(subject.id);
    const done = subjectLessons.filter((lesson) =>
      completedLessons.includes(lesson.id)
    ).length;
    const subjectResults = quizResults.filter(
      (result) => result.subjectId === subject.id
    );
    const avg =
      subjectResults.length > 0
        ? Math.round(
            subjectResults.reduce((sum, result) => sum + result.percentage, 0) /
              subjectResults.length
          )
        : null;
    return {
      subject,
      lessonTotal: subjectLessons.length,
      lessonsDone: done,
      lessonPercent:
        subjectLessons.length > 0 ? Math.round((done / subjectLessons.length) * 100) : 0,
      quizCount: subjectResults.length,
      averageScore: avg,
    };
  });

  const needsPractice = subjectStats
    .filter((item) => item.averageScore !== null && item.averageScore < 70)
    .sort((a, b) => a.averageScore - b.averageScore)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
            {user.fullName}&apos;s Learning Record
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            My Progress
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Saved automatically in this browser&apos;s localStorage. Review your
            completed lessons, quiz history, and subjects that need more practice.
          </p>
        </div>
        <Link
          href="/quiz"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Take a Quiz <ArrowRight size={16} />
        </Link>
      </div>

      {/* Summary cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={CheckCircle2} label="Lessons Completed" value={`${completedLessons.length}/${totalLessons}`} />
        <Stat icon={BookOpen} label="Overall Lesson Progress" value={`${overallPercentage}%`} />
        <Stat icon={ClipboardCheck} label="Quizzes Attempted" value={quizResults.length} />
        <Stat icon={TrendingUp} label="Average / Best Score" value={`${averageScore}% / ${bestScore}%`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Progress by subject */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <BarChart3 size={20} className="text-blue-900" />
            <h2 className="text-lg font-semibold text-slate-900">Progress by Subject</h2>
          </div>
          <div className="mt-5 space-y-5">
            {subjectStats.map((item) => (
              <div key={item.subject.id}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <Link
                    href={`/subjects/${item.subject.id}`}
                    className="font-medium text-slate-900 hover:text-blue-900 hover:underline"
                  >
                    {item.subject.name}
                  </Link>
                  <span className="text-xs text-slate-500">
                    {item.lessonsDone}/{item.lessonTotal} lessons
                    {item.averageScore !== null ? ` • Quiz avg: ${item.averageScore}%` : " • No quiz yet"}
                  </span>
                </div>
                <div className="mt-2">
                  <ProgressBar value={item.lessonPercent} showLabel={false} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          {/* Needs practice */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Target size={20} className="text-amber-700" />
              <h2 className="text-lg font-semibold text-slate-900">Subjects to Practise</h2>
            </div>
            {needsPractice.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">
                {quizResults.length === 0
                  ? "Take a quiz to see which subjects need more revision."
                  : "Great work — no subject is below 70% right now. Keep revising!"}
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {needsPractice.map((item) => (
                  <li
                    key={item.subject.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-amber-950">{item.subject.name}</p>
                      <p className="text-xs text-amber-800">
                        Average quiz score: {item.averageScore}%
                      </p>
                    </div>
                    <Link
                      href={`/practice?subject=${item.subject.id}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                    >
                      Practise <ArrowRight size={13} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Completed lessons list */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-slate-900">Completed Lessons</h2>
            </div>
            {completedLessons.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">
                No lessons completed yet.{" "}
                <Link href="/subjects" className="font-semibold text-blue-900 hover:underline">
                  Browse subjects
                </Link>
              </p>
            ) : (
              <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto">
                {completedLessons.map((lessonId) => {
                  const lesson = getLessonById(lessonId);
                  if (!lesson) return null;
                  const subject = getSubjectById(lesson.subjectId);
                  return (
                    <li key={lessonId}>
                      <Link
                        href={`/lessons/${lesson.id}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-sm hover:bg-blue-50"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900">{lesson.title}</p>
                          <p className="text-xs text-slate-500">{subject?.name}</p>
                        </div>
                        <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>

      {/* Quiz history */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck size={20} className="text-blue-900" />
            <h2 className="text-lg font-semibold text-slate-900">Quiz History</h2>
          </div>
          <p className="text-xs text-slate-500">{quizResults.length} attempt{quizResults.length === 1 ? "" : "s"}</p>
        </div>

        {quizResults.length === 0 ? (
          <div className="mt-4 rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
            No quiz attempts yet.{" "}
            <Link href="/quiz" className="font-semibold text-blue-900 hover:underline">
              Start your first quiz
            </Link>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-2.5 pr-4">Subject</th>
                  <th className="py-2.5 pr-4">Topic</th>
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Correct</th>
                  <th className="py-2.5 pr-4">Score</th>
                  <th className="py-2.5">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quizResults.map((result) => (
                  <tr key={result.id}>
                    <td className="py-3 pr-4 font-medium text-slate-900">{result.subjectName}</td>
                    <td className="py-3 pr-4 text-slate-600">{result.topicTitle}</td>
                    <td className="py-3 pr-4 text-xs text-slate-500">
                      {new Date(result.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 pr-4 text-slate-700">
                      {result.correct}/{result.total}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          result.percentage >= 50
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-red-50 text-red-800"
                        }`}
                      >
                        {result.percentage}%
                      </span>
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/results?resultId=${result.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                      >
                        View <ArrowRight size={13} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-4 flex items-center gap-1.5 text-xs text-amber-800">
          <AlertTriangle size={14} /> Progress is stored per browser using localStorage.
          Clearing browser data will remove it.
        </p>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
        <Icon size={18} />
      </span>
      <p className="mt-3 text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}
