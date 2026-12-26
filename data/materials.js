// Downloadable PDF study guides stored in public/materials/.
// These are original revision notes created for this platform, NOT official
// national examination papers. To add a new PDF, place the file in
// public/materials/ and add one object below.

export const materials = [
  {
    id: "mat-guide",
    subjectId: "mathematics",
    topicId: "algebra",
    title: "Mathematics Revision Guide",
    description:
      "Summary of algebra, functions, geometry, trigonometry, and statistics with key formulas.",
    fileName: "/materials/mathematics-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "eng-guide",
    subjectId: "english",
    topicId: "grammar",
    title: "English Grammar & Writing Guide",
    description:
      "Tenses, subject-verb agreement, essay structure, formal letters, and comprehension tips.",
    fileName: "/materials/english-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "phy-guide",
    subjectId: "physics",
    topicId: "mechanics",
    title: "Physics Formula & Concept Guide",
    description:
      "Motion, forces, energy, Ohm's law, and waves with worked formula reminders.",
    fileName: "/materials/physics-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "re-guide",
    subjectId: "religious-education",
    topicId: "values",
    title: "Religious Education Study Notes",
    description:
      "Moral values, world religions, sacred texts, and community service summary.",
    fileName: "/materials/religious-education-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "react-guide",
    subjectId: "react-development",
    topicId: "components",
    title: "React & Next.js Quick Reference",
    description:
      "Components, JSX, props, state, hooks, lists, keys, and App Router routing essentials.",
    fileName: "/materials/react-development-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "flutter-guide",
    subjectId: "flutter-dart",
    topicId: "widgets",
    title: "Flutter & Dart Summary Sheet",
    description:
      "Dart basics, widgets, layouts, setState, and screen navigation in one page.",
    fileName: "/materials/flutter-dart-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "py-guide",
    subjectId: "python-programming",
    topicId: "variables",
    title: "Python Programming Notes",
    description:
      "Variables, conditionals, loops, functions, collections, files, classes, and pandas basics.",
    fileName: "/materials/python-programming-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "devops-guide",
    subjectId: "devops",
    topicId: "git",
    title: "DevOps Essentials Guide",
    description:
      "Git workflow, CI/CD pipelines, Docker containers, cloud deployment, and monitoring.",
    fileName: "/materials/devops-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "bch-guide",
    subjectId: "blockchain-solidity",
    topicId: "intro",
    title: "Blockchain & Solidity Notes",
    description:
      "Blocks, hashing, keys, Ethereum gas, Solidity mappings, and contract security.",
    fileName: "/materials/blockchain-solidity-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
  {
    id: "ml-guide",
    subjectId: "machine-learning",
    topicId: "intro",
    title: "Machine Learning Overview",
    description:
      "ML workflow, train/test split, regression, classification, clustering, and evaluation.",
    fileName: "/materials/machine-learning-study-guide.pdf",
    label: "PDF Study Guide",
    official: false,
  },
];

export function getMaterialsBySubject(subjectId) {
  return materials.filter((item) => item.subjectId === subjectId);
}
