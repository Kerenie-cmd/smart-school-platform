"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  Timer,
  AlertCircle,
} from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import { questions, getQuestionTopics } from "@/data/questions";
import { calculateResults, formatTime } from "@/lib/quizUtils";
import { addQuizResult, addActivity } from "@/lib/storage";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

function QuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Setup state
  const [subjectId, setSubjectId] = useState(searchParams.get("subject") || "react-development");
  const [topicId, setTopicId] = useState("all");
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [durationMinutes, setDurationMinutes] = useState(10);

  // Active quiz state
  const [phase, setPhase] = useState("setup"); // "setup" | "active"
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [showConfirm, setShowConfirm] = useState(false);

  const deadlineRef = useRef(null);
  const submitRef = useRef(null);

  const activeSubject = getSubjectById(subjectId);
  const availableTopics = useMemo(() => getQuestionTopics(subjectId), [subjectId]);

  const answeredCount = quizQuestions.filter(
    (item) => answers[item.id] !== undefined
  ).length;

  function handleSubjectChange(newSubject) {
    setSubjectId(newSubject);
    setTopicId("all");
  }

  function startQuiz() {
    const selected = questions.filter(
      (item) =>
        item.subjectId === subjectId &&
        (topicId === "all" || item.topicId === topicId)
    );
    if (selected.length === 0) return;

    const seconds = durationMinutes * 60;
    setQuizQuestions(selected);
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeft(seconds);
    deadlineRef.current = Date.now() + seconds * 1000;
    setPhase("active");
  }

  // Optional countdown timer. The interval computes remaining time from a
  // deadline timestamp so it stays accurate even if the tab is throttled.
  useEffect(() => {
    if (!timerEnabled || phase !== "active") return;
    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((deadlineRef.current - Date.now()) / 1000)
      );
      setTimeLeft(remaining);
      if (remaining === 0) {
        clearInterval(interval);
        submitRef.current?.();
      }
    }, 500);
    return () => clearInterval(interval);
  }, [timerEnabled, phase]);

  function submitQuiz() {
    const selectedTopic = quizQuestions[0]?.topicTitle || "All Topics";
    const result = calculateResults(quizQuestions, answers);
    const savedResult = {
      id: `result_${Date.now()}`,
      subjectId,
      subjectName: activeSubject?.name || subjectId,
      topicId,
      topicTitle: topicId === "all" ? "All Topics" : selectedTopic,
      total: result.total,
      correct: result.correct,
      incorrect: result.incorrect,
      percentage: result.percentage,
      feedback: result.feedback,
      details: result.details,
      timeTakenSeconds: timerEnabled ? durationMinutes * 60 - timeLeft : null,
      createdAt: new Date().toISOString(),
    };

    addQuizResult(savedResult);
    addActivity({
      type: "quiz",
      description: `Completed ${savedResult.subjectName} quiz: ${savedResult.percentage}%`,
    });
    setShowConfirm(false);
    router.push(`/results?resultId=${savedResult.id}`);
  }

  // Keep a fresh copy of submitQuiz for the timer's auto-submit callback.
  // Assigning inside useEffect avoids touching refs during render.
  useEffect(() => {
    submitRef.current = submitQuiz;
  });

  if (phase === "setup") {
    const questionCount = questions.filter(
      (item) =>
        item.subjectId === subjectId &&
        (topicId === "all" || item.topicId === topicId)
    ).length;

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
          Assessment
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Interactive Quiz
        </h1>
        <p className="mt-2 text-slate-600">
          Choose a subject and topic, answer questions one at a time, navigate
          freely, and submit for automatic marking.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="quiz-subject" className="block text-sm font-medium text-slate-700">
                Subject
              </label>
              <select
                id="quiz-subject"
                value={subjectId}
                onChange={(event) => handleSubjectChange(event.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              >
                {subjects.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quiz-topic" className="block text-sm font-medium text-slate-700">
                Topic
              </label>
              <select
                id="quiz-topic"
                value={topicId}
                onChange={(event) => setTopicId(event.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              >
                <option value="all">All available topics</option>
                {availableTopics.map((id) => {
                  const topic = activeSubject?.topics.find((item) => item.id === id);
                  return (
                    <option key={id} value={id}>
                      {topic?.title || id}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Timer size={18} className="text-blue-900" />
                <span className="text-sm font-medium text-slate-800">Enable quiz timer</span>
              </div>
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(event) => setTimerEnabled(event.target.checked)}
                className="h-4 w-4 accent-blue-900"
              />
            </div>
            {timerEnabled && (
              <div className="mt-4 flex items-center gap-3">
                <label htmlFor="quiz-minutes" className="text-sm text-slate-600">
                  Time limit (minutes):
                </label>
                <select
                  id="quiz-minutes"
                  value={durationMinutes}
                  onChange={(event) => setDurationMinutes(Number(event.target.value))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  {[5, 10, 15, 20, 30].map((minutes) => (
                    <option key={minutes} value={minutes}>{minutes} minutes</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-600">
              <p className="font-semibold text-slate-900">{questionCount} questions</p>
              <p>Marking: correct ÷ total × 100</p>
            </div>
            <button
              type="button"
              onClick={startQuiz}
              disabled={questionCount === 0}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              <Play size={17} /> Start Quiz
            </button>
          </div>

          {questionCount === 0 && (
            <p className="mt-4 flex items-center gap-2 text-sm text-amber-800">
              <AlertCircle size={16} /> No questions are available for this subject yet.
              Choose React Development, Python Programming, Mathematics, or Physics.
            </p>
          )}
        </div>

        <p className="mt-5 text-xs text-slate-500">
          Attempting a quiz saves the result to your browser&apos;s localStorage so
          it appears on your dashboard and progress page.
        </p>
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentIndex];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
            {activeSubject?.name} &bull; {topicId === "all" ? "All Topics" : currentQuestion?.topicTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Quiz in Progress</h1>
        </div>
        {timerEnabled && (
          <div
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold ${
              timeLeft <= 30
                ? "bg-red-50 text-red-800"
                : "bg-blue-50 text-blue-900"
            }`}
          >
            <Clock size={17} /> {formatTime(timeLeft)}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div>
          <QuizQuestion
            question={currentQuestion}
            index={currentIndex}
            total={quizQuestions.length}
            selectedIndex={answers[currentQuestion.id]}
            onSelect={(optionIndex) =>
              setAnswers((previous) => ({ ...previous, [currentQuestion.id]: optionIndex }))
            }
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft size={16} /> Previous
            </button>
            {currentIndex < quizQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((index) => Math.min(quizQuestions.length - 1, index + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirm(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <Flag size={16} /> Submit Quiz
              </button>
            )}
          </div>
        </div>

        {/* Navigation sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Question Navigation</h2>
          <p className="mt-1 text-xs text-slate-500">
            {answeredCount} of {quizQuestions.length} answered
          </p>
          <div className="mt-4">
            <ProgressBar value={(answeredCount / quizQuestions.length) * 100} showLabel={false} />
          </div>
          <div className="mt-5 grid grid-cols-5 gap-2">
            {quizQuestions.map((item, index) => {
              const isAnswered = answers[item.id] !== undefined;
              const isCurrent = index === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`flex h-10 items-center justify-center rounded-lg text-sm font-semibold transition ${
                    isCurrent
                      ? "bg-blue-900 text-white ring-2 ring-blue-300"
                      : isAnswered
                        ? "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                  aria-label={`Go to question ${index + 1}${isAnswered ? " (answered)" : ""}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-[11px] text-slate-600">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-emerald-100" /> Answered
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-slate-100" /> Not answered
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-blue-900" /> Current
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <CheckCircle2 size={16} /> Submit Quiz
          </button>
          <Link
            href="/quiz"
            className="mt-3 block text-center text-xs font-medium text-slate-500 hover:text-red-700"
          >
            Exit quiz without saving
          </Link>
        </aside>
      </div>

      {/* Submit confirmation */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm quiz submission"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-slate-900">Submit your quiz?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              You have answered <strong>{answeredCount}</strong> of{" "}
              <strong>{quizQuestions.length}</strong> questions. Unanswered
              questions are marked incorrect. Once submitted, you cannot change
              your answers.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Keep working
              </button>
              <button
                type="button"
                onClick={submitQuiz}
                className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Yes, submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-slate-600">
          Loading quiz...
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
