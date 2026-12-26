# Oral Assessment Preparation Notes

Use these short answers when your teacher asks about the project. Keep answers clear, honest, and in your own words.

## 1. What is your project?
“It is a Smart School Learning and National Examination Revision Platform for World Mission High School. Students can study 10 subjects with 60 lessons, download 10 study guide PDFs, practise original questions, take auto-marked quizzes, and track progress. Administrators can upload genuine past papers and study notes and manage student accounts.”

## 2. Why did you choose Next.js?
“Next.js App Router gives file-based routing and dynamic routes like `/subjects/[id]` and `/lessons/[id]`. It also lets me mix Server Components for static content with Client Components for interactive forms and quizzes, and it provides a production build and linting.”

## 3. Explain Server Components vs Client Components.
“Server Components render on the server and send HTML to the browser, so they are good for static pages like the homepage. Client Components start with `'use client'` and can use React hooks, event handlers, and `localStorage`, so forms, quizzes, and dashboards are Client Components.”

## 4. How does authentication work?
“On `/register`, we validate the name, email, and password, hash the password with SHA-256 using the browser Web Crypto API, and save the user in `localStorage`. `/login` hashes the typed password and compares it with the stored hash, then saves the active session and redirects based on `role`: `student` → `/dashboard`, `admin` → `/admin/dashboard`.”

## 5. Is this authentication secure for a real website?
“No. It is fine for this school project because it needs no server, but browser `localStorage` and client-side role checks can be edited by a user. For real deployment I would move accounts, password hashing with a salt, sessions, HTTP-only cookies, role checks, and PDF files to a secure backend.”

## 6. How does the quiz mark answers?
“Each question stores `correctIndex`. `calculateResults()` in `lib/quizUtils.js` compares the student’s selected option index with `correctIndex`, counts the correct answers, and calculates `percentage = (correct / total) × 100`. The result and answer review are saved in `localStorage`.”

## 7. How many original questions did you write, and where?
“26 original multiple-choice questions in `data/questions.js`: 10 for React Development, 10 for Python Programming, 3 for Mathematics, and 3 for Physics. Each has four options, a difficulty, and an explanation. They are original practice questions, not official exam questions.”

## 8. Why is the past papers list empty at first?
“Because we must not invent or generate fake official exam papers. `data/pastPapers.js` is an empty catalogue with a documented format. Authentic papers are added either by an administrator uploading PDFs in `/admin/dashboard` or by placing genuine PDFs in `public/past-papers/` and registering them in code.”

## 9. How does the admin restriction work?
“Admin creation at `/admin/setup` requires the code `WMHS-ADMIN-2026`. `/admin/dashboard` reads the active user and checks `currentUser.role === 'admin'`; students are redirected to `/login`. The Admin link in the Navbar is only rendered for admins. Again, this is client-side only, so a production system would enforce it on the server.”

## 10. What can the administrator do?
“Upload genuine past paper PDFs with optional marking guides, upload study note PDFs linked to a subject and topic, delete uploaded papers or notes, and view or delete registered student accounts with a confirmation dialog.”

## 11. How are uploaded PDFs stored?
“PDFs must be 1 MB or smaller. `FileReader` converts each file to a Data URL (base64), which is saved in `localStorage` under `smartSchool_adminPapers` or `smartSchool_adminMaterials`. The Past Papers and Materials pages merge those with the built-in data.”

## 12. What is `localStorage` and why did you use it?
“`localStorage` is a key-value store built into the browser that survives page refresh. I used it so accounts, quiz results, completed lessons, activities, and admin uploads persist without setting up a database server.”

## 13. How do you track progress?
“`/progress` reads completed lesson IDs and saved quiz results from `localStorage`. It computes completed lessons per subject, average quiz score per subject, recent quiz history, and subjects that need more practice, then displays them with progress bars.”

## 14. What challenges did you face?
“Three main ones: (1) Next.js prerendering errors with `new Date()` and `useSearchParams()`, solved with a fixed year constant and `<Suspense>`; (2) ESLint React Hooks rules, solved by deferring `localStorage` reads into `setTimeout` inside `useEffect`; (3) a controlled-to-uncontrolled input warning when switching admin tabs, solved by giving each form a unique React `key`.”

## 15. What would you improve next?
“Add a backend database and real authentication with HTTP-only cookies, server-side role checks, cloud storage for larger PDFs, teacher dashboards with analytics, and more questions for every subject.”

## 16. How is the project organised in Git?
“It is a standalone Git repository with 7 logical commits: project setup, learning content, authentication and progress, quiz and practice, admin area, documentation, and shared utilities. `README.md` explains how to run it, and `docs/TECHNICAL_REPORT.md` explains the design.”

---

### Demo talking points for the teacher
- Show `/` → `/subjects` → `/subjects/react-development` → `/lessons/react-state`.
- Show `/materials` and open a study guide PDF.
- Show `/practice` and `/quiz`, submit a quiz, then show `/results` and `/progress`.
- Log out, open `/admin/setup`, enter `WMHS-ADMIN-2026`, create the admin account, upload a small genuine PDF, then show it on `/past-papers` or `/materials` and show the **Manage Students** tab.
- Point out the Authenticity notice and explain why official papers are not fabricated.
- Point out the honest security limitation in `README.md` and explain the production improvement.
