PAST PAPERS FOLDER
==================

This folder holds authentic national examination past papers and official
marking guides.

Rules:
- Only use genuine papers obtained from World Mission High School or the
  official national examination body.
- Do NOT present generated or invented questions as official past papers.
- Use clear file names, for example:
    mathematics-2024-paper1.pdf
    mathematics-2024-marking-guide.pdf

Adding papers:
- Administrators can upload PDFs directly in /admin/dashboard (Add Past Paper).
- To register a bundled PDF in code, add an object with these fields to
  data/pastPapers.js:
    id, subjectId, year, examType, title, paperUrl, markingGuideUrl (optional),
    notes (optional), official: true
