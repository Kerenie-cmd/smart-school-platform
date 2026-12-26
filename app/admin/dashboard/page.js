"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { subjects, getSubjectById } from "@/data/subjects";
import {
  getCurrentUser,
  getUsers,
  deleteUser,
  logoutUser,
  getAdminPapers,
  addAdminPaper,
  deleteAdminPaper,
  getAdminMaterials,
  addAdminMaterial,
  deleteAdminMaterial,
  addActivity,
} from "@/lib/storage";

// Browser localStorage is small (~5 MB), so uploaded PDFs are limited to 1 MB.
// In a real production system, files would upload to a server/cloud storage.
const MAX_PDF_BYTES = 1_000_000;
const DEFAULT_YEAR = 2025;

function readPdfAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    if (file.type !== "application/pdf") {
      reject(new Error("Please choose a PDF file only."));
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      reject(new Error("PDF is too large (maximum 1 MB)."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the selected PDF."));
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState("paper");
  const [papers, setPapers] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [students, setStudents] = useState([]);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const [paperForm, setPaperForm] = useState({
    subjectId: "mathematics",
    year: DEFAULT_YEAR,
    examType: "National Examination",
    title: "",
    notes: "",
    official: false,
    paperFile: null,
    guideFile: null,
  });

  const [materialForm, setMaterialForm] = useState({
    subjectId: "react-development",
    topicId: "components",
    title: "",
    description: "",
    file: null,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentUser = getCurrentUser();
      // Role guard: normal students cannot open the admin dashboard.
      if (!currentUser || currentUser.role !== "admin") {
        router.replace("/login");
        return;
      }
      setAdmin(currentUser);
      setPapers(getAdminPapers());
      setMaterials(getAdminMaterials());
      setStudents(getUsers().filter((user) => user.role !== "admin"));
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.push("/login");
  }

  function updatePaperForm(field, value) {
    setPaperForm((previous) => ({ ...previous, [field]: value }));
    setError("");
    setSuccess("");
  }

  function updateMaterialForm(field, value) {
    setMaterialForm((previous) => ({ ...previous, [field]: value }));
    setError("");
    setSuccess("");
  }

  async function handlePaperSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const year = Number(paperForm.year);
    if (!paperForm.title.trim()) {
      setError("Please enter a paper title.");
      return;
    }
    if (!year || year < 1990 || year > 2100) {
      setError("Please enter a valid examination year.");
      return;
    }
    if (!paperForm.paperFile) {
      setError("Please choose the past paper PDF file.");
      return;
    }

    try {
      setSaving(true);
      const paperUrl = await readPdfAsDataUrl(paperForm.paperFile);
      const markingGuideUrl = await readPdfAsDataUrl(paperForm.guideFile);
      const subject = getSubjectById(paperForm.subjectId);

      const paper = {
        id: `admin_paper_${Date.now()}`,
        subjectId: paperForm.subjectId,
        subjectName: subject?.name || paperForm.subjectId,
        year,
        examType: paperForm.examType.trim() || "National Examination",
        title: paperForm.title.trim(),
        notes: paperForm.notes.trim(),
        official: paperForm.official,
        paperUrl,
        markingGuideUrl,
        createdBy: admin.fullName,
        createdAt: new Date().toISOString(),
      };

      setPapers(addAdminPaper(paper));
      addActivity({ type: "admin-paper", description: `Added past paper: ${paper.title}` });
      setPaperForm({
        subjectId: "mathematics",
        year: new Date().getFullYear() - 1,
        examType: "National Examination",
        title: "",
        notes: "",
        official: false,
        paperFile: null,
        guideFile: null,
      });
      setSuccess("Past paper saved. It now appears on the Past Papers page.");
    } catch (err) {
      setError(err.message || "Could not save the past paper.");
    } finally {
      setSaving(false);
    }
  }

  async function handleMaterialSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!materialForm.title.trim()) {
      setError("Please enter a study note title.");
      return;
    }
    if (!materialForm.file) {
      setError("Please choose the study note PDF file.");
      return;
    }

    try {
      setSaving(true);
      const fileName = await readPdfAsDataUrl(materialForm.file);
      const subject = getSubjectById(materialForm.subjectId);
      const topic = subject?.topics.find((item) => item.id === materialForm.topicId);

      const material = {
        id: `admin_note_${Date.now()}`,
        subjectId: materialForm.subjectId,
        topicId: materialForm.topicId,
        title: materialForm.title.trim(),
        description: materialForm.description.trim(),
        fileName,
        label: "Admin Study Note",
        official: false,
        createdBy: admin.fullName,
        createdAt: new Date().toISOString(),
      };

      setMaterials(addAdminMaterial(material));
      addActivity({ type: "admin-note", description: `Added study note: ${material.title}` });
      setMaterialForm({
        subjectId: "react-development",
        topicId: "components",
        title: "",
        description: "",
        file: null,
      });
      setSuccess(`Study note saved under ${subject?.name} • ${topic?.title || "General"}.`);
    } catch (err) {
      setError(err.message || "Could not save the study note.");
    } finally {
      setSaving(false);
    }
  }

  function handleDeletePaper(id) {
    setPapers(deleteAdminPaper(id));
    setSuccess("Past paper removed.");
  }

  function handleDeleteMaterial(id) {
    setMaterials(deleteAdminMaterial(id));
    setSuccess("Study note removed.");
  }

  function confirmDeleteStudent() {
    if (!studentToDelete) return;
    const updated = deleteUser(studentToDelete.id);
    setStudents(updated.filter((user) => user.role !== "admin"));
    addActivity({
      type: "admin-student-delete",
      description: `Removed student account: ${studentToDelete.fullName}`,
    });
    setSuccess(`${studentToDelete.fullName}'s account has been deleted. They can no longer log in.`);
    setStudentToDelete(null);
  }

  if (!ready || !admin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-600">Loading administrator dashboard...</p>
      </div>
    );
  }

  const selectedMaterialSubject = getSubjectById(materialForm.subjectId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-950 to-blue-800 p-6 text-white sm:p-8">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <ShieldCheck size={16} /> Administrator Area
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome, {admin.fullName}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-blue-100">
            This area is restricted to administrator accounts. Add genuine past
            papers and study note PDFs for students to view and download.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          <LogOut size={16} /> Log out
        </button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStat icon={FileText} label="Past Papers Added" value={papers.length} />
        <AdminStat icon={BookOpen} label="Study Notes Added" value={materials.length} />
        <AdminStat icon={BookOpen} label="Registered Students" value={students.length} />
        <AdminStat icon={ShieldCheck} label="Role" value="Administrator" />
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="mt-5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => { setActiveTab("paper"); setError(""); setSuccess(""); }}
          className={`-mb-px inline-flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold ${
            activeTab === "paper"
              ? "border-blue-900 text-blue-900"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <FileText size={17} /> Add Past Paper
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab("note"); setError(""); setSuccess(""); }}
          className={`-mb-px inline-flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold ${
            activeTab === "note"
              ? "border-blue-900 text-blue-900"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <BookOpen size={17} /> Add Study Note / Material
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab("students"); setError(""); setSuccess(""); }}
          className={`-mb-px inline-flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold ${
            activeTab === "students"
              ? "border-blue-900 text-blue-900"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Trash2 size={17} /> Manage Students
        </button>
      </div>

      {activeTab === "students" && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Registered Students ({students.length})</h2>
          <p className="mt-1 text-xs text-slate-500">
            Administrators can remove student accounts. Deleted students can no longer log in.
          </p>
          {students.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No student accounts have been registered yet.</p>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                    <th className="py-2.5 pr-4">Full Name</th>
                    <th className="py-2.5 pr-4">Email</th>
                    <th className="py-2.5 pr-4">Registered</th>
                    <th className="py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="py-3 pr-4 font-medium text-slate-900">{student.fullName}</td>
                      <td className="py-3 pr-4 text-slate-600">{student.email}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500">
                        {student.createdAt ? new Date(student.createdAt).toLocaleDateString() : "-"}
                      </td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => setStudentToDelete(student)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <div className={`mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr] ${activeTab === "students" ? "hidden" : ""}`}>
        {/* Forms */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {activeTab === "paper" ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">Add Genuine Past Paper</h2>
              <p className="mt-1 text-xs text-slate-500">
                Only upload authentic papers from your school or the official examination authority.
              </p>
              <form key="paper-form" onSubmit={handlePaperSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ap-subject" className="block text-sm font-medium text-slate-700">Subject</label>
                    <select
                      id="ap-subject"
                      value={paperForm.subjectId}
                      onChange={(e) => updatePaperForm("subjectId", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                    >
                      {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ap-year" className="block text-sm font-medium text-slate-700">Year</label>
                    <input
                      id="ap-year"
                      type="number"
                      min="1990"
                      max="2100"
                      value={paperForm.year}
                      onChange={(e) => updatePaperForm("year", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ap-title" className="block text-sm font-medium text-slate-700">Paper title</label>
                  <input
                    id="ap-title"
                    type="text"
                    value={paperForm.title}
                    onChange={(e) => updatePaperForm("title", e.target.value)}
                    placeholder="e.g. Mathematics National Examination Paper 1"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ap-type" className="block text-sm font-medium text-slate-700">Examination type</label>
                  <input
                    id="ap-type"
                    type="text"
                    value={paperForm.examType}
                    onChange={(e) => updatePaperForm("examType", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ap-notes" className="block text-sm font-medium text-slate-700">Short note (optional)</label>
                  <input
                    id="ap-notes"
                    type="text"
                    value={paperForm.notes}
                    onChange={(e) => updatePaperForm("notes", e.target.value)}
                    placeholder="e.g. Compulsory questions, 2 hours"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ap-pdf" className="block text-sm font-medium text-slate-700">
                    Paper PDF (max 1 MB)
                  </label>
                  <input
                    id="ap-pdf"
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => updatePaperForm("paperFile", e.target.files?.[0] || null)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ap-guide" className="block text-sm font-medium text-slate-700">
                    Marking guide / answer key PDF (optional, max 1 MB)
                  </label>
                  <input
                    id="ap-guide"
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => updatePaperForm("guideFile", e.target.files?.[0] || null)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <label className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={paperForm.official}
                    onChange={(e) => updatePaperForm("official", e.target.checked)}
                    className="mt-0.5 accent-blue-900"
                  />
                  I confirm this is an authentic paper obtained from the school or official examination body.
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                >
                  <Upload size={16} /> {saving ? "Saving..." : "Save Past Paper"}
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-lg font-semibold text-slate-900">Add Study Note / Material</h2>
              <p className="mt-1 text-xs text-slate-500">
                Upload a PDF study guide linked to a subject and topic.
              </p>
              <form key="note-form" onSubmit={handleMaterialSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="an-subject" className="block text-sm font-medium text-slate-700">Subject</label>
                    <select
                      id="an-subject"
                      value={materialForm.subjectId}
                      onChange={(e) => {
                        const nextSubject = getSubjectById(e.target.value);
                        setMaterialForm((prev) => ({
                          ...prev,
                          subjectId: e.target.value,
                          topicId: nextSubject?.topics[0]?.id || "all",
                        }));
                        setError("");
                      }}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                    >
                      {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="an-topic" className="block text-sm font-medium text-slate-700">Topic</label>
                    <select
                      id="an-topic"
                      value={materialForm.topicId}
                      onChange={(e) => updateMaterialForm("topicId", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                    >
                      {selectedMaterialSubject?.topics.map((topic) => (
                        <option key={topic.id} value={topic.id}>{topic.title}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="an-title" className="block text-sm font-medium text-slate-700">Note title</label>
                  <input
                    id="an-title"
                    type="text"
                    value={materialForm.title}
                    onChange={(e) => updateMaterialForm("title", e.target.value)}
                    placeholder="e.g. Hooks Summary Sheet"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="an-desc" className="block text-sm font-medium text-slate-700">Description (optional)</label>
                  <textarea
                    id="an-desc"
                    rows={3}
                    value={materialForm.description}
                    onChange={(e) => updateMaterialForm("description", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="an-pdf" className="block text-sm font-medium text-slate-700">
                    Study note PDF (max 1 MB)
                  </label>
                  <input
                    id="an-pdf"
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => updateMaterialForm("file", e.target.files?.[0] || null)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                >
                  <Plus size={16} /> {saving ? "Saving..." : "Save Study Note"}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Uploaded items */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Uploaded Past Papers ({papers.length})
            </h2>
            {papers.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No past papers uploaded by admin yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {papers.map((paper) => (
                  <li
                    key={paper.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{paper.title}</p>
                      <p className="text-xs text-slate-500">
                        {paper.subjectName} • {paper.year} • {paper.official ? "Confirmed genuine" : "Unverified"}
                      </p>
                      <div className="mt-2 flex gap-3 text-xs font-semibold text-blue-900">
                        <a href={paper.paperUrl} target="_blank" rel="noopener noreferrer">View</a>
                        <a href={paper.paperUrl} download={`${paper.title}.pdf`}>Download</a>
                        {paper.markingGuideUrl && (
                          <a href={paper.markingGuideUrl} target="_blank" rel="noopener noreferrer">
                            Marking Guide
                          </a>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeletePaper(paper.id)}
                      className="rounded p-1.5 text-red-700 hover:bg-red-50"
                      aria-label={`Delete ${paper.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Uploaded Study Notes ({materials.length})
            </h2>
            {materials.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No study notes uploaded by admin yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {materials.map((material) => (
                  <li
                    key={material.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{material.title}</p>
                      <p className="text-xs text-slate-500">
                        {getSubjectById(material.subjectId)?.name} • {material.topicId}
                      </p>
                      <div className="mt-2 flex gap-3 text-xs font-semibold text-blue-900">
                        <a href={material.fileName} target="_blank" rel="noopener noreferrer">View</a>
                        <a href={material.fileName} download={`${material.title}.pdf`} className="inline-flex items-center gap-1">
                          <Download size={12} /> Download
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMaterial(material.id)}
                      className="rounded p-1.5 text-red-700 hover:bg-red-50"
                      aria-label={`Delete ${material.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <p className="mt-6 rounded-lg bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">
        Implementation note: accounts, roles, and uploaded PDFs are stored in this
        browser&apos;s local storage. A live school deployment should enforce
        authentication and permissions on a secure server with database-backed
        accounts and server-side file storage.
      </p>

      {studentToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm student deletion"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">Delete student account?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Are you sure you want to permanently delete{" "}
              <strong>{studentToDelete.fullName}</strong> ({studentToDelete.email})?
              They will no longer be able to log in. This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setStudentToDelete(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteStudent}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Yes, Delete Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminStat({ icon: Icon, label, value }) {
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
