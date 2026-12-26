// National Examination Past Papers catalogue.
//
// Academic integrity rule:
// Only add AUTHENTIC past examination papers obtained from the school or the
// official national examination body. Never present generated or invented
// questions as official national examination papers.
//
// Administrators upload genuine papers and marking guides from /admin/dashboard.
// Additional authentic papers may also be registered here by adding an object
// with the format below and placing the PDF in public/past-papers/:
//
// {
//   id: "mathematics-2024",
//   subjectId: "mathematics",       // must match an id in data/subjects.js
//   year: 2024,
//   examType: "National Examination",
//   title: "Mathematics National Examination Paper 1",
//   paperUrl: "/past-papers/mathematics-2024-paper1.pdf",
//   markingGuideUrl: "/past-papers/mathematics-2024-marking-guide.pdf", // optional
//   notes: "Paper 1: compulsory questions", // optional
//   official: true,
// }

export const pastPapers = [];

export function getPastPapersBySubject(subjectId) {
  return pastPapers.filter((paper) => paper.subjectId === subjectId);
}

export function getAvailableYears(list = pastPapers) {
  return Array.from(new Set(list.map((paper) => paper.year))).sort((a, b) => b - a);
}

export function filterPastPapers(
  { subject = "all", year = "all", search = "" } = {},
  list = pastPapers
) {
  const term = search.trim().toLowerCase();
  return list
    .filter((paper) => subject === "all" || paper.subjectId === subject)
    .filter((paper) => year === "all" || String(paper.year) === String(year))
    .filter((paper) => !term || `${paper.title} ${paper.examType || ""} ${paper.notes || ""}`.toLowerCase().includes(term))
    .sort((a, b) => b.year - a.year);
}
