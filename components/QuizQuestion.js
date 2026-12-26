"use client";

import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";

// Reusable question component used by both Practice and Quiz pages.
// Props:
//   question       - question object from data/questions.js
//   index          - zero-based question index
//   total          - total number of questions
//   selectedIndex  - currently chosen option index (or undefined)
//   onSelect       - callback receiving the chosen option index
//   showResult     - whether to reveal correct/incorrect styling
export default function QuizQuestion({
  question,
  index,
  total,
  selectedIndex,
  onSelect,
  showResult = false,
}) {
  const isAnswered = selectedIndex !== undefined && selectedIndex !== null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
          Question {index + 1} of {total}
        </span>
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
            {question.topicTitle}
          </span>
          <span className="rounded-full bg-sky-50 px-2.5 py-1 text-sky-800">
            {question.difficulty}
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-base font-semibold leading-7 text-slate-900 sm:text-lg">
        {question.question}
      </h3>

      <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={question.question}>
        {question.options.map((option, optionIndex) => {
          const chosen = selectedIndex === optionIndex;
          const isCorrectOption = optionIndex === question.correctIndex;

          let style =
            "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/50";
          if (showResult && isCorrectOption) {
            style = "border-emerald-400 bg-emerald-50 text-emerald-950";
          } else if (showResult && chosen && !isCorrectOption) {
            style = "border-red-400 bg-red-50 text-red-950";
          } else if (chosen) {
            style = "border-blue-700 bg-blue-50 text-blue-950";
          }

          return (
            <button
              key={optionIndex}
              type="button"
              role="radio"
              aria-checked={chosen}
              disabled={showResult}
              onClick={() => onSelect(optionIndex)}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                {String.fromCharCode(65 + optionIndex)}
              </span>
              <span className="flex-1 leading-6">{option}</span>
              {showResult && isCorrectOption && (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" />
              )}
              {showResult && chosen && !isCorrectOption && (
                <XCircle size={18} className="mt-0.5 shrink-0 text-red-700" />
              )}
            </button>
          );
        })}
      </div>

      {showResult && (
        <div
          className={`mt-4 flex items-start gap-2 rounded-lg px-4 py-3 text-sm ${
            selectedIndex === question.correctIndex
              ? "bg-emerald-50 text-emerald-900"
              : "bg-amber-50 text-amber-950"
          }`}
        >
          <HelpCircle size={17} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">
              {selectedIndex === question.correctIndex
                ? "Correct!"
                : isAnswered
                  ? "Not quite — here is the explanation"
                  : "No answer selected — here is the explanation"}
            </p>
            <p className="mt-1 leading-6">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
