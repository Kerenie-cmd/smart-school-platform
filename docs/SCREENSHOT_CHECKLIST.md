# Screenshot Checklist for Submission

All 16 screenshots below are already captured in the project's **`screenshots/`** folder (`01-homepage.png` through `16-mobile-view.png`). Desktop views are full-page PNGs; the mobile view is 390×844 px. Follow the steps below only if you want to retake them with your own student/admin details.

| # | Page | What to show |
| --- | --- | --- |
| 1 | `/` | Homepage hero, feature cards, statistics, and subject preview |
| 2 | `/register` | Student registration form |
| 3 | `/login` | Login form and admin setup/info link |
| 4 | `/dashboard` | Logged-in student dashboard with stats, progress, and activities |
| 5 | `/subjects` | 10 subjects with search and category filter |
| 6 | `/subjects/react-development` | Dynamic subject page with topics and lesson cards |
| 7 | `/lessons/react-state` | Lesson reader with notes, example, exercise, and complete button |
| 8 | `/materials` | Study guide list, filters, and PDF preview/open action |
| 9 | `/past-papers` | Authenticity notice, filters, and admin-added genuine paper (if uploaded) |
| 10 | `/practice` | Practice questions with subject/difficulty filters and feedback |
| 11 | `/quiz` | Active quiz with question, options, timer, and navigation grid |
| 12 | `/results` | Score summary and answer explanations |
| 13 | `/progress` | Per-subject progress bars and quiz history |
| 14 | `/admin/setup` | Administrator setup form with setup code hint |
| 15 | `/admin/dashboard` | Admin stats, upload tabs, uploaded items, and Manage Students tab |
| 16 | Mobile homepage or dashboard | Responsive layout at ~390 px width |

## Quick capture tips (Windows)

- **Snipping Tool:** `Win + Shift + S` → select region → save as PNG.
- **Full browser page:** Chrome/Edge DevTools (`F12`) → `Ctrl + Shift + P` → type `Capture full size screenshot` → Enter.
- **Mobile view:** DevTools (`F12`) → toggle device toolbar (`Ctrl + Shift + M`) → pick iPhone 12/13 → take screenshot.

## Suggested naming

```text
01-homepage.png
02-register.png
03-login.png
04-student-dashboard.png
05-subjects.png
06-subject-detail.png
07-lesson-reader.png
08-materials.png
09-past-papers.png
10-practice.png
11-quiz.png
12-results.png
13-progress.png
14-admin-setup.png
15-admin-dashboard.png
16-mobile-view.png
```

`docs/TECHNICAL_REPORT.pdf` is the 5-page report without screenshots. For your final submission, either insert the most important 8–10 images from `screenshots/` into the report (homepage, dashboard, subjects, lesson, materials, quiz, results, progress, admin dashboard, mobile) using Word/Google Docs, or submit the PDF together with the `screenshots/` folder.

The saved captures use a sample student account (`Jane Uwimana`) and a sample administrator account (`School Administrator`) created in the dev browser's `localStorage`; they demonstrate the real UI, quiz results, and progress screens without exposing any personal credentials.
