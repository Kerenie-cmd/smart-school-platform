"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Download,
  Eye,
  FileCheck2,
  FileText,
  Info,
  SearchX,
  X,
  ArrowRight,
} from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import {
  pastPapers,
  filterPastPapers,
  getAvailableYears,
} from "@/data/pastPapers";
import { getAdminPapers } from "@/lib/storage";
import SearchBar from "@/components/SearchBar";

export default function PastPapersPage() {
  const [subject, setSubject] = useState("all");
  const [year, setYear] = useState("all");
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState(null);
  const [adminPapers, setAdminPapers] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setAdminPapers(getAdminPapers()), 0);
    return () => clearTimeout(timer);
  }, []);

  // Merge code-defined papers with PDFs uploaded by the administrator.
  const allPapers = [...adminPapers, ...pastPapers];
  const years = getAvailableYears(allPapers);
  const results = filterPastPapers({ subject, year, search }, allPapers);

  // Group the filtered papers by examination year for clear organisation.
  const groupedByYear = results.reduce((groups, paper) => {
    if (!groups[paper.year]) groups[paper.year] = [];
    groups[paper.year].push(paper);
    return groups;
  }, {});

  function resetFilters() {
    setSubject("all");
    setYear("all");
    setSearch("");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
          National Examination Revision
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Past Papers
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Browse authentic past examination papers by subject and year, view PDFs
          inside the platform, download copies, and access official marking
          guides when available.
        </p>
      </div>

      {/* Integrity notice */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-950">
        <Info size={19} className="mt-0.5 shrink-0 text-blue-800" />
        <div>
          <p className="font-semibold">Authenticity notice</p>
          <p className="mt-1 leading-6 text-blue-900">
            Only genuine papers from the official examination body or your school
            are published here. No AI-generated questions are presented as
            official national examination papers. There are currently{" "}
            <strong>{allPapers.length} paper{allPapers.length === 1 ? "" : "s"}</strong>{" "}
            available; administrators can add genuine PDFs from the Admin Dashboard.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
        <div>
          <label htmlFor="pp-subject" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Subject
          </label>
          <select
            id="pp-subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All subjects</option>
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pp-year" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Examination Year
          </label>
          <select
            id="pp-year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pp-search" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Search Papers
          </label>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Title, exam type or notes..."
            className="mt-1.5"
          />
        </div>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <SearchX size={24} />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            {allPapers.length === 0
              ? "No official past papers have been uploaded yet"
              : "No papers match your filters"}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
            {allPapers.length === 0
              ? "To keep this platform honest, official papers are only added once genuine PDFs are supplied by the school or examination authority. Administrators can upload them from the Admin Dashboard."
              : "Try changing the subject, year, or search term."}
          </p>
          {allPapers.length > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {Object.keys(groupedByYear)
            .map(Number)
            .sort((a, b) => b - a)
            .map((yearGroup) => (
              <section key={yearGroup}>
                <h2 className="text-2xl font-bold text-slate-900">{yearGroup} Papers</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {groupedByYear[yearGroup].map((paper) => {
                    const paperSubject = getSubjectById(paper.subjectId);
                    return (
                      <article
                        key={paper.id}
                        className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
                            <FileText size={22} />
                          </span>
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                            {paper.official ? "Official Paper" : "Unverified"}
                          </span>
                        </div>
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-blue-800">
                          {paperSubject?.name} &bull; {paper.year} &bull; {paper.examType}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-slate-900">{paper.title}</h3>
                        {paper.notes && (
                          <p className="mt-2 text-sm text-slate-600">{paper.notes}</p>
                        )}
                        {paper.createdBy && (
                          <p className="mt-1 flex-1 text-xs text-slate-400">
                            Uploaded by {paper.createdBy}
                          </p>
                        )}
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setPreview({
                                title: paper.title,
                                fileName: paper.paperUrl,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                          >
                            <Eye size={15} /> View PDF
                          </button>
                          <a
                            href={paper.paperUrl}
                            download
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                          >
                            <Download size={15} /> Download
                          </a>
                          {paper.markingGuideUrl && (
                            <a
                              href={paper.markingGuideUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                            >
                              <FileCheck2 size={15} /> Marking Guide
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
        </div>
      )}

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          How administrators add genuine papers
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
          <li>Obtain an authentic PDF from your school or the official examination authority.</li>
          <li>Open the Admin Dashboard and select <strong>Add Past Paper</strong>.</li>
          <li>Enter the subject, year, paper title, examination type, and optional notes.</li>
          <li>Upload the paper PDF and, when available, the official marking guide PDF.</li>
          <li>Confirm the paper is authentic and save. It appears here with search, filters, PDF viewer, and download.</li>
        </ol>
      </section>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/practice"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline"
        >
          Practise original questions instead <ArrowRight size={15} />
        </Link>
        <Link
          href="/materials"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline"
        >
          Browse study guides <ArrowRight size={15} />
        </Link>
      </div>

      {/* PDF viewer modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
        >
          <div className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
              <p className="truncate text-sm font-semibold text-slate-900">{preview.title}</p>
              <div className="flex items-center gap-2">
                <a
                  href={preview.fileName}
                  download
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
            <iframe src={preview.fileName} title={preview.title} className="h-full w-full flex-1" />
          </div>
        </div>
      )}
    </div>
  );
}
