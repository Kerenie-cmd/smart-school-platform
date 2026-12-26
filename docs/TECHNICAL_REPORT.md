# Smart School Learning and National Examination Revision Platform — Technical Report

**Student:** Kerenie Ineza  
**Programme:** Level 5 Software Development (L5 SOD)  
**Module:** React Development with Next.js  
**Institution:** World Mission High School  
**Year:** 2026  

---

## 1. Introduction

Students at World Mission High School need a single place to revise general and technology subjects, download study guides, practise questions, and prepare for national examinations. This platform brings those activities together in one responsive web application.

The system was built with **Next.js 16 (App Router)**, **JavaScript**, **React 19**, and **Tailwind CSS 4**. It contains 10 subjects in 2 categories, 60 lessons, 10 downloadable PDF study guides, 26 original practice questions, an auto-marked timed quiz, progress tracking, student accounts, and a restricted administrator area for uploading genuine past papers and study notes.

The application is delivered as a complete Git repository with documented setup instructions, reproducible PDF generators, and a clean commit history.

---

## 2. Problem Statement and Objectives

### Problem
Revision materials are often scattered across notebooks, chat groups, and uncoordinated files. Students have limited structured practice with instant feedback, and teachers lack a simple way to publish authentic past papers and notes to a shared platform.

### Objectives
1. Organise 10 subjects into General Education and Technology categories.
2. Provide multiple structured lessons per subject with notes, examples, and exercises.
3. Offer downloadable PDF study guides for every subject.
4. Provide a genuine past-papers section that never presents invented papers as official.
5. Create at least 10 original practice questions for two subjects and auto-mark quizzes using `(correct / total) × 100`.
6. Implement student registration, login, dashboard, and progress tracking.
7. Implement a role-restricted administrator area to upload/delete papers and notes and manage student accounts.
8. Apply responsive design, search/filtering, loading and error states, dynamic routes, and both Server and Client Components.
9. Version the project with meaningful Git commits and document it for handover.

---

## 3. Technology Choices

| Technology | Reason for choosing it |
| --- | --- |
| Next.js App Router | File-based routing, dynamic routes (`[id]`), Server/Client Component model, and production build support. |
| JavaScript (no TypeScript) | Meets assessment requirements and keeps the code approachable for L5 learners. |
| React 19 hooks | `useState` and `useEffect` manage forms, filters, timers, and browser storage. |
| Tailwind CSS 4 | Utility classes enable consistent, responsive layouts without separate CSS files per page. |
| `lucide-react` | Lightweight icon set for navigation, stats, and actions. |
| `localStorage` | Allows accounts, quiz results, progress, and admin uploads to persist without a backend server. |
| Web Crypto API | Hashes passwords with SHA-256 before storage so plaintext passwords are not saved. |
| Git / GitHub | Version control, staged commit history, and teacher access via repository collaboration. |

**Security caveat:** browser `localStorage` and client-side role checks are suitable for an academic prototype only. A live school deployment would require server-side authentication, HTTP-only cookies, database-backed role checks, and secure server/cloud file storage. This limitation is stated openly in `README.md` and discussed in Section 8.

---

## 4. System Design and Architecture

### 4.1 Folder structure
- `app/` — routes and pages (homepage, auth, dashboard, subjects, lessons, materials, past papers, practice, quiz, results, progress, admin).
- `components/` — reusable UI: `Navbar`, `Footer`, `SubjectCard`, `LessonCard`, `ProgressBar`, `SearchBar`, `QuizQuestion`, `SubjectContent`.
- `data/` — structured content: `subjects.js`, `lessons.js`, `materials.js`, `questions.js`, `pastPapers.js`.
- `lib/` — `storage.js` (safe localStorage wrappers), `authUtils.js` (hashing and validation), `quizUtils.js` (marking formula and timer formatting).
- `public/materials/` — 10 generated study guide PDFs.
- `public/past-papers/` — folder reserved for genuine past paper PDFs.
- `scripts/` — `generateStudyGuides.js` reproduces the PDF study guides from lesson data.
- `docs/` — technical report (Markdown and PDF), screenshot checklist, and oral assessment notes.
- `screenshots/` — 16 captured PNGs covering all main student and administrator screens plus a mobile view.

### 4.2 Data model
Subjects contain topics; topics contain subtopics; lessons reference a `subjectId` and `topicId`. Materials and questions also reference subject/topic IDs, so filters and dynamic pages can join related records consistently.

Past papers follow a documented schema (`id`, `subjectId`, `year`, `examType`, `title`, `paperUrl`, optional `markingGuideUrl`, `notes`, `official`). The `pastPapers` array starts empty because no official papers were supplied; the admin dashboard lets an administrator add genuine PDFs at runtime.

### 4.3 Rendering strategy
Pages that only display static content are **Server Components** by default. Pages that need state, event handlers, or browser storage start with `"use client"`. `Suspense` wraps components using `useSearchParams()` so Next.js prerendering succeeds. Browser reads are deferred with `setTimeout(..., 0)` inside effects to avoid hydration mismatches and `react-hooks/set-state-in-effect` lint errors.

---

## 5. Implemented Features

### 5.1 Learning content
The homepage presents platform statistics, features, and a subject preview. `/subjects` supports search and category filtering. `/subjects/[id]` shows topics and lessons for a subject. `/lessons/[id]` renders notes, a worked example, an exercise, and a "Mark lesson complete" button that updates progress in `localStorage`.

### 5.2 Materials and past papers
`/materials` lists 10 study guide PDFs plus administrator-uploaded notes, with search and subject/topic filters and an in-app PDF preview modal. `/past-papers` merges the code-defined list with admin-uploaded papers, groups them by year, supports filters, and provides PDF viewing, downloading, and marking guide links.

An **Authenticity notice** states that only genuine papers from the school or official examination body may be published; no generated questions are presented as official exam papers.

### 5.3 Practice, quiz, and results
`data/questions.js` holds 26 original MCQs with four options, difficulty, topic, and an explanation. React Development and Python Programming each have 10 questions; Mathematics and Physics have 3 additional questions each.

`/practice` lets students answer filtered questions with immediate feedback. `/quiz` builds a quiz (subject/topic/difficulty filters), shows one question at a time with a navigation grid and countdown timer, and asks for confirmation before submission. `calculateResults()` in `lib/quizUtils.js` applies the required formula:

```
score = (correct / total) × 100
```

`/results` stores each attempt and displays a full review of selected answers, correct answers, and explanations.

### 5.4 Authentication, dashboard, and progress
`/register` validates name, email, and password, then hashes the password with SHA-256 via `window.crypto.subtle`. `/login` verifies credentials and redirects students to `/dashboard` or administrators to `/admin/dashboard`.

`/dashboard` shows statistics, recent activity, recommended lessons, and completed lessons. `/progress` calculates per-subject progress bars, quiz averages, quiz history, and subjects needing more practice.

### 5.5 Administrator area
Admin creation at `/admin/setup` requires the setup code `WMHS-ADMIN-2026`. `/admin/dashboard` checks `currentUser.role === "admin"` and redirects everyone else to `/login`.

The admin has three tabs:
1. **Add Past Paper** — subject, year, title, exam type, notes, paper PDF, optional marking guide PDF, authenticity checkbox.
2. **Add Study Note / Material** — subject, topic, title, description, PDF.
3. **Manage Students** — table of registered students with confirmed account deletion.

PDFs up to 1 MB are read with `FileReader` as Data URLs and stored in `smartSchool_adminPapers` / `smartSchool_adminMaterials`, then merged into `/past-papers` and `/materials`. The admin navigation link is hidden from students.

---

## 6. Testing and Verification

| Check | Result |
| --- | --- |
| `npm run lint` (ESLint) | Passes with no errors or warnings. |
| `npm run build` (production build) | Passes; 28 routes generated. |
| HTTP 200 on key routes (`/`, `/login`, `/register`, `/dashboard`, `/subjects`, `/materials`, `/past-papers`, `/practice`, `/quiz`, `/results`, `/progress`, `/admin/setup`, `/admin/dashboard`) | Verified on the local dev server. |
| Student registration, login, logout, and persistence | Verified manually. |
| Quiz scoring `(correct / total) × 100`, saved results, and answer review | Verified manually. |
| Progress bars, quiz averages, completed lessons | Verified manually. |
| Admin setup code, role redirect, PDF uploads, deletion of papers/notes/students | Verified manually. |
| Controlled/uncontrolled form warning when switching admin tabs | Fixed by giving each form a unique React `key`. |

**Errors resolved during development:**
- Next.js prerender error caused by `new Date().getFullYear()` in the Footer → replaced with a fixed `CURRENT_YEAR = 2026`.
- `usePathname()` / `useSearchParams()` outside `<Suspense>` → added `<Suspense>` boundaries in `app/layout.js` and relevant pages.
- ESLint `react-hooks/set-state-in-effect`, `react-hooks/purity`, `react-hooks/refs` → deferred `localStorage` reads with `setTimeout(..., 0)` and moved a ref assignment into `useEffect`.
- React "changing a controlled input to be uncontrolled" on admin tab switching → added `key="paper-form"` and `key="note-form"` so React mounts separate form subtrees.

---

## 7. Git and Documentation

The project is a standalone Git repository with 7 incremental commits:

1. Set up Next.js App Router project with Tailwind and shared layout
2. Add 10 subjects, 60 lessons, reusable components, and PDF study guides
3. Add authentication, student dashboard, and progress tracking
4. Add original questions, practice, timed quiz, auto-marking, and past papers page
5. Add restricted administrator area with PDF uploads and student management
6. Document setup, administrator access, security notes, and Git attributes
7. Include shared quiz marking utilities and update project structure

`README.md` documents installation, accounts, the administrator setup code, folder structure, troubleshooting, and security notes. `docs/SCREENSHOT_CHECKLIST.md` lists the screenshots to capture for the assessment portfolio.

---

## 8. Limitations and Future Improvements

1. **Authentication is browser-only.** `localStorage` is shared per browser/device and can be cleared or edited by the user. A production version should use a backend database, salted password hashing (for example bcrypt/Argon2), and HTTP-only session cookies with server-side role checks.
2. **File uploads are limited to 1 MB** because PDFs are converted to Data URLs in `localStorage`. A server/cloud object store would remove this limit and allow larger papers.
3. **Past paper catalogue starts empty** until the school supplies genuine official PDFs. This is intentional to protect academic integrity.
4. **Content coverage:** React and Python have 10 original questions each as required; other subjects can be extended using the documented question format.
5. **Future features:** teacher analytics, downloadable progress certificates, spaced-repetition reminders, and multi-language support.

---

## 9. Conclusion

The Smart School Learning and National Examination Revision Platform meets the functional and technical requirements of the Level 5 Software Development assessment. It combines structured learning content, downloadable study guides, authentic past-paper publishing, original practice questions, auto-marked quizzes, progress tracking, and role-based administration in one responsive Next.js application.

The source code is clean, linted, production-buildable, documented, and committed in logical stages, making it ready for teacher review and oral assessment.
