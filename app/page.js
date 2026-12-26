import Link from "next/link";
import {
  BookOpen,
  FileText,
  ClipboardCheck,
  BarChart3,
  ArrowRight,
  GraduationCap,
  Clock,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Study by Subject",
    description:
      "Access 10 subjects with structured lessons, notes, examples, and exercises organized by topic.",
    href: "/subjects",
  },
  {
    icon: FileText,
    title: "Past Papers & Materials",
    description:
      "Browse learning materials and national examination past papers, view PDFs, and download for revision.",
    href: "/past-papers",
  },
  {
    icon: ClipboardCheck,
    title: "Practice & Quizzes",
    description:
      "Answer practice questions and take interactive quizzes with automatic marking and explanations.",
    href: "/quiz",
  },
  {
    icon: BarChart3,
    title: "Track Your Progress",
    description:
      "Monitor completed lessons, quiz scores, and learning progress from your personal dashboard.",
    href: "/progress",
  },
];

const stats = [
  { value: "10", label: "Subjects" },
  { value: "60", label: "Lessons" },
  { value: "26", label: "Practice Questions" },
  { value: "10", label: "Study Guides" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100">
              <GraduationCap size={16} />
              World Mission High School &bull; L5 SOD
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Learn Smarter.{" "}
              <span className="text-sky-300">Revise Better.</span>{" "}
              Succeed Confidently.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">
              Smart School brings your subjects, lessons, past examination
              papers, practice questions, and quizzes into one place &mdash; so
              you can study effectively and track your progress.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/subjects"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-950 shadow hover:bg-blue-50"
              >
                Explore Subjects
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white/10 px-4 py-5 text-center"
                  >
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                  <Clock size={18} className="text-sky-300" />
                  <span className="text-sm text-blue-50">
                    Study anytime with organized lessons and notes
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                  <ShieldCheck size={18} className="text-sky-300" />
                  <span className="text-sm text-blue-50">
                    Practice with quizzes and automatic marking
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
            What you can do
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Everything you need to learn and revise
          </h2>
          <p className="mt-4 text-slate-600">
            One platform for lessons, materials, past papers, practice, and
            progress tracking.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                  <Icon size={24} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-900">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Subjects preview */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
                Subjects
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Built for general and technology learning
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                From Mathematics and Physics to React, Python, DevOps, and
                Machine Learning &mdash; explore subjects that matter for your
                studies and future.
              </p>
            </div>
            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              View all subjects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Mathematics",
              "English",
              "Physics",
              "React Development",
              "Python Programming",
              "Flutter & Dart",
              "DevOps",
              "Blockchain & Solidity",
              "Machine Learning",
              "Religious Education",
            ].map((name) => (
              <div
                key={name}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-800"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-blue-900 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold">Ready to start learning?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Create your student account to save your progress, take quizzes, and
            keep track of your revision journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-950 hover:bg-blue-50"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              I have an account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
