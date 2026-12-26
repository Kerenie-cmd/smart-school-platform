"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  LogOut,
  ArrowRight,
  Clock,
  LayoutDashboard,
  BarChart3,
  GraduationCap,
} from "lucide-react";
import {
  getCurrentUser,
  logoutUser,
  getCompletedLessons,
  getQuizResults,
  getActivities,
} from "@/lib/storage";
import { subjects } from "@/data/subjects";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/subjects", label: "Subjects", icon: BookOpen },
  { href: "/materials", label: "Learning Materials", icon: GraduationCap },
  { href: "/past-papers", label: "Past Papers", icon: ClipboardCheck },
  { href: "/practice", label: "Practice", icon: CheckCircle2 },
  { href: "/quiz", label: "Interactive Quiz", icon: ClipboardCheck },
  { href: "/progress", label: "My Progress", icon: BarChart3 },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [activities, setActivities] = useState([]);

  // useEffect runs only in the browser after the component mounts.
  // localStorage cannot be read during Server Component rendering.
  // We defer the state updates to the next tick so the first render matches
  // the server HTML (no hydration mismatch) and avoids cascading renders.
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
      setActivities(getActivities());
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.push("/login");
  }

  if (!ready || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-600">Loading your dashboard...</p>
      </div>
    );
  }

  const averageScore =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce((sum, result) => sum + result.percentage, 0) /
            quizResults.length
        )
      : 0;

  // Simple progress indicator: completed lessons compared to a target of 50 lessons.
  const overallProgress = Math.min(Math.round((completedLessons.length / 50) * 100), 100);

  const recommended = subjects.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-24">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Student Menu
            </p>
            <p className="mt-2 truncate text-sm font-semibold text-blue-950">{user.fullName}</p>
          </div>
          <nav className="mt-3 space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900"
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            <LogOut size={17} />
            Log out
          </button>
        </aside>

        {/* Main content */}
        <div className="space-y-8">
          <div className="rounded-2xl bg-gradient-to-r from-blue-950 to-blue-800 p-6 text-white sm:p-8">
            <p className="text-sm text-blue-200">Student Dashboard</p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Welcome back, {user.fullName}!
            </h1>
            <p className="mt-2 text-sm text-blue-100">
              Keep learning, practise regularly, and track how far you have come.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/subjects"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-50"
              >
                Continue Learning <ArrowRight size={16} />
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Take a Quiz
              </Link>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={BookOpen}
              label="Available Subjects"
              value={subjects.length}
              tone="bg-blue-50 text-blue-900"
            />
            <StatCard
              icon={CheckCircle2}
              label="Lessons Completed"
              value={completedLessons.length}
              tone="bg-emerald-50 text-emerald-800"
            />
            <StatCard
              icon={ClipboardCheck}
              label="Quizzes Attempted"
              value={quizResults.length}
              tone="bg-sky-50 text-sky-800"
            />
            <StatCard
              icon={TrendingUp}
              label="Average Quiz Score"
              value={`${averageScore}%`}
              tone="bg-amber-50 text-amber-800"
            />
          </div>

          {/* Progress + Recommended */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Learning Progress</h2>
              <p className="mt-1 text-sm text-slate-500">
                {completedLessons.length} lesson{completedLessons.length === 1 ? "" : "s"} completed so far
              </p>
              <div className="mt-5">
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Overall progress toward 50 lessons</span>
                  <span>{overallProgress}%</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-900 transition-all"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
              <Link
                href="/progress"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-900 hover:underline"
              >
                View detailed progress <ArrowRight size={14} />
              </Link>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Recommended Lessons</h2>
              <p className="mt-1 text-sm text-slate-500">Start with these popular subjects</p>
              <ul className="mt-4 space-y-3">
                {recommended.map((subject) => (
                  <li key={subject.id}>
                    <Link
                      href={`/subjects/${subject.id}`}
                      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 hover:border-blue-200 hover:bg-blue-50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{subject.name}</p>
                        <p className="text-xs text-slate-500">
                          {subject.topics.length} topics available
                        </p>
                      </div>
                      <ArrowRight size={16} className="text-blue-900" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Recent results + activities */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Recent Quiz Results</h2>
              {quizResults.length === 0 ? (
                <div className="mt-4 rounded-lg bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  No quizzes yet.{" "}
                  <Link href="/quiz" className="font-semibold text-blue-900 hover:underline">
                    Take your first quiz
                  </Link>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-slate-100">
                  {quizResults.slice(0, 5).map((result) => (
                    <li
                      key={result.id}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900">{result.subjectName}</p>
                        <p className="text-xs text-slate-500">{result.topicTitle}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          result.percentage >= 50
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-red-50 text-red-800"
                        }`}
                      >
                        {result.percentage}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Recent Learning Activities</h2>
              {activities.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No activities recorded yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-slate-100">
                  {activities.slice(0, 5).map((activity, index) => (
                    <li key={`${activity.timestamp}-${index}`} className="flex items-start gap-3 py-3">
                      <Clock size={16} className="mt-0.5 shrink-0 text-blue-900" />
                      <div>
                        <p className="text-sm text-slate-800">{activity.description}</p>
                        <p className="text-xs text-slate-400">
                          {new Date(activity.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tone }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
        <Icon size={20} />
      </span>
      <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}
