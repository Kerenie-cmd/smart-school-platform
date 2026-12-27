# Smart School Learning and National Examination Revision Platform

A responsive web application built for a **Level 5 Software Development** school assessment. It helps students revise 10 subjects, read lessons, download study notes, practise original questions, take auto-marked quizzes, and track their learning progress. An administrator area allows a teacher to add genuine past papers and study notes, and to manage student accounts.

> **Storage and security note:** Accounts, login sessions, quiz results, progress, and administrator uploads are stored in the browser's `localStorage`. This keeps the platform self-contained without a backend, but it is **not production-secure authentication**. See [Security notes](#security-notes).

---

## Features

- **Homepage** with subject categories, platform statistics, and quick navigation.
- **10 subjects in 2 categories** (General Education and Technology), with **60 lessons** (5 lessons per subject).
- **Dynamic subject and lesson pages** (`/subjects/[id]` and `/lessons/[id]`) with summaries, notes, examples, exercises, and "Mark lesson complete".
- **Learning materials** (`/materials`) with 10 downloadable PDF study guides plus admin-uploaded notes; searchable and filterable by subject and topic.
- **Past papers** (`/past-papers`) with subject/year/type filters. No invented "official" papers are included: the list starts empty and administrators upload **genuine** papers and marking guides.
- **Practice questions** (`/practice`) with 26 **original** multiple-choice questions (10 React Development, 10 Python Programming, 3 Mathematics, 3 Physics), filterable by subject, topic, difficulty, and keyword.
- **Interactive quiz** (`/quiz`) with subject/topic/difficulty setup, one question at a time, question navigation grid, countdown timer, confirmation before submitting, auto-marking, and instant explanations.
- **Score formula:** `score = (correct / total) × 100`.
- **Results page** (`/results`) showing saved attempts and full answer-by-answer review.
- **Progress dashboard** (`/progress`) with per-subject progress bars, quiz averages, quiz history, completed lessons, and subjects needing more practice.
- **Authentication** (`/register`, `/login`, `/dashboard`) using SHA-256 password hashing through the browser Web Crypto API.
- **Restricted administrator area** (`/admin/setup`, `/admin/dashboard`):
  - Create an admin account using a setup code.
  - Upload genuine past paper PDFs (optional marking guide) and study note PDFs (max 1 MB each).
  - Delete uploaded papers/notes.
  - View registered students and delete a student account (with confirmation).
  - Students never see the Admin navigation link and are redirected away from `/admin/dashboard`.

---

## Tech stack

| Tool | Purpose |
| --- | --- |
| Next.js 16 (App Router, JavaScript) | Pages, routing, Server and Client Components |
| React 19 | Component state and interactivity (`useState`, `useEffect`) |
| Tailwind CSS 4 | Responsive styling |
| `lucide-react` | Icons |
| `localStorage` + Web Crypto API | Browser persistence and SHA-256 password hashing |
| ESLint | Code quality checks |
| Git & GitHub | Version control and portfolio submission |

No TypeScript and no external database are used.

---

## Getting started

Requirements: **Node.js 20+**, npm, and a modern browser.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

Useful commands:

```bash
npm run lint    # check code quality
npm run build   # create a production build
npm run start   # run the production build
```

---

## Accounts and administrator access

### Register as a student
1. Go to **http://localhost:3000/register**.
2. Enter your full name, email, and password.
3. You are logged in and sent to **/dashboard**.

Log out and log back in at **/login** to test that your account persists in `localStorage`.

### Create the administrator account
1. Go to **http://localhost:3000/admin/setup** (also linked from **/login** as *Admin setup / login info* and from the Footer as *Admin Access*).
2. Enter the administrator setup code: **`WMHS-ADMIN-2026`**
3. Enter an admin name, email, and password, then click **Create Admin Account**.
4. You are taken straight to **/admin/dashboard**, and the **Admin** link appears in the navbar.

To log in as admin later, use **/login** with the admin email and password. While a student is logged in, `/admin/dashboard` redirects to `/login` — log out first.

### Uploading genuine content
- In **Add Past Paper**, choose a subject, year, title, paper PDF (max 1 MB), optional marking guide PDF, and tick the checkbox confirming the paper is authentic.
- In **Add Study Note / Material**, choose a subject and topic, enter a title, and choose a PDF (max 1 MB).
- In **Manage Students**, view registered students and delete an account after confirming.
- Uploaded files are converted to Data URLs with `FileReader` and saved under `smartSchool_adminPapers` and `smartSchool_adminMaterials` in `localStorage`, then merged into `/past-papers` and `/materials` for all users.

---

## Past paper policy

Only **genuine** past papers provided by the school or the official examination authority may be uploaded. `data/pastPapers.js` intentionally contains an empty array (`pastPapers = []`) plus a documented schema and `filterPastPapers()` helper. No AI-generated or invented papers are presented as official examination material. Practice and quiz questions in `data/questions.js` are clearly labelled as original school-project questions.

---

## Project structure

```text
smart-school-platform/
├── app/
│   ├── page.js                    # Homepage (Server Component)
│   ├── layout.js, loading.js, error.js, globals.css
│   ├── register/page.js           # Student registration
│   ├── login/page.js              # Login + role-based redirect
│   ├── dashboard/page.js          # Protected student dashboard
│   ├── subjects/page.js           # All 10 subjects + search/category filter
│   ├── subjects/[id]/page.js      # Dynamic subject detail + topics
│   ├── lessons/[id]/page.js       # Dynamic lesson reader + complete button
│   ├── materials/page.js          # Study guides + admin notes + downloads
│   ├── past-papers/page.js        # Genuine papers + filters
│   ├── practice/page.js           # Practice questions + filters
│   ├── quiz/page.js               # Timed auto-marked quiz
│   ├── results/page.js            # Saved results + answer review
│   ├── progress/page.js           # Progress bars and quiz history
│   └── admin/
│       ├── setup/page.js          # Setup-code gated admin creation
│       └── dashboard/page.js      # Restricted admin uploads + student management
├── components/
│   ├── Navbar.js, Footer.js
│   ├── SubjectCard.js, LessonCard.js, ProgressBar.js, SearchBar.js
│   ├── QuizQuestion.js, SubjectContent.js
├── data/
│   ├── subjects.js                # 10 subjects, topics, subtopics
│   ├── lessons.js                 # 60 lessons
│   ├── materials.js               # 10 study guide records
│   ├── questions.js               # 26 original MCQs with explanations
│   └── pastPapers.js              # Empty genuine-paper list + schema
├── lib/
│   ├── authUtils.js               # SHA-256 hashing and validation
│   ├── quizUtils.js               # Score formula, timer formatting, difficulty list
│   └── storage.js                 # Safe localStorage helpers
├── public/
│   ├── materials/                 # 10 generated study guide PDFs
│   └── past-papers/               # Folder for authentic past paper PDFs
├── scripts/
│   ├── generateStudyGuides.js     # Reproducible study guide PDF generator
│   └── generateReportPdf.js       # Rebuilds docs/TECHNICAL_REPORT.pdf from Markdown
├── docs/
│   ├── TECHNICAL_REPORT.md        # 5-page technical report (source)
│   ├── TECHNICAL_REPORT.pdf       # Ready-to-submit PDF version
│   ├── SCREENSHOT_CHECKLIST.md    # Screenshot guide for the 16 captured images
│   └── ORAL_PREP.md               # Oral assessment Q&A and demo script
├── screenshots/                   # 16 captured UI screenshots (PNG)
├── AGENTS.md                      # Next.js agent rules (generated by next dev)
└── README.md
```

---

## Security notes

- Passwords are hashed with SHA-256 via `window.crypto.subtle` before being stored, but **client-side hashing without a server-side salt and secure session cookie is not real security**.
- The administrator setup code (`WMHS-ADMIN-2026`) and all role checks live in browser JavaScript. Anyone who reads the code can see them.
- A live deployment needs a backend database, server-side authentication and authorisation (for example HTTP-only session cookies), role checks on every API route, and file storage in a secure server/cloud bucket.

---

## Troubleshooting

- **Port 3000 already in use:** stop the old `npm run dev` process, or start with `npm run dev -- -p 3001`.
- **Changes not showing:** hard-refresh the browser (`Ctrl + R`) or restart `npm run dev`.
- **Upload says storage is full:** `localStorage` is usually limited to about 5 MB; use PDFs smaller than 1 MB or delete older uploads.
- **Cannot open `/admin/dashboard`:** log out of the student account first, then log in with the admin account (or create it at `/admin/setup` with the setup code).
- **Build error about `new Date()` or `useSearchParams()`:** dynamic values must be stable during prerendering; this project uses a fixed `CURRENT_YEAR` constant in the Footer and `<Suspense>` boundaries around `useSearchParams()` components.

---

## Assessment checklist coverage

| Requirement | Where it is implemented |
| --- | --- |
| 10 subjects in 2 categories | `data/subjects.js`, `/subjects` |
| Multiple lessons per subject (60 total) | `data/lessons.js`, `/lessons/[id]` |
| Learning materials with downloadable PDFs | `data/materials.js`, `/materials`, `public/materials` |
| Genuine past papers only | `data/pastPapers.js`, `/past-papers`, `/admin/dashboard` |
| 10+ original questions for 2 subjects | `data/questions.js` (React Development & Python Programming) |
| Interactive auto-marked quiz + `(correct / total) × 100` | `/quiz`, `/results` |
| Authentication and role separation | `/register`, `/login`, `/admin/setup`, `lib/authUtils.js` |
| Dashboard and progress tracking | `/dashboard`, `/progress` |
| Search and filters | `/subjects`, `/materials`, `/past-papers`, `/practice`, `/quiz` |
| Loading and error states | `app/loading.js`, `app/error.js`, page-level states |
| Dynamic routes | `/subjects/[id]`, `/lessons/[id]` |
| Server and Client Components | Default Server Components; `"use client"` for interactive pages |
| Responsive design | Tailwind CSS utility classes across all pages |
| Git history and documentation | Git commits, `README.md`, technical report, screenshots |

## Author
- Name: [INEZA Kerenie]
- Class: [L5 SOD A]
- GitHub username: [Kerenie-cmd]
- Repository: [https://github.com/Kerenie-cmd/smart-school-platform.git]
- Time i added teacher:26th December 2026
