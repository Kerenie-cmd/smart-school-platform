// Generates genuine, simple PDF study guides for each subject from our lesson data.
// These are original revision summaries created for this platform —
// they are NOT official national examination past papers.
// Run: node scripts/generateStudyGuides.js

const fs = require("fs");
const path = require("path");

const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    code: "MATH",
    objectives: [
      "Solve algebraic equations and inequalities confidently",
      "Apply geometric and trigonometric reasoning",
      "Interpret functions, graphs, and statistical data",
    ],
    topics: ["Algebra", "Functions and Graphs", "Geometry", "Trigonometry", "Statistics"],
    notes: [
      "Simplify expressions by collecting like terms: 2(3x + 4) - 5x = x + 8.",
      "Solve equations by doing the same operation to both sides.",
      "Straight line: y = mx + c, where m is gradient and c is y-intercept.",
      "Interior angles of a polygon with n sides: (n - 2) x 180 degrees.",
      "Mean = sum of values / number of values; Probability = favourable / total.",
    ],
  },
  {
    id: "english",
    name: "English",
    code: "ENG",
    objectives: [
      "Use grammar and vocabulary accurately",
      "Write clear essays, letters, and reports",
      "Analyse texts with evidence and inference",
    ],
    topics: ["Grammar", "Comprehension", "Writing Skills", "Literature", "Speaking"],
    notes: [
      "Simple present for habits (She studies); continuous for now (She is studying).",
      "Match singular subjects with singular verbs: She goes, They go.",
      "Essay structure: introduction with thesis, body paragraphs, conclusion.",
      "Formal letters use polite language, clear layout, and no slang.",
      "An inference must be supported by evidence from the text.",
    ],
  },
  {
    id: "physics",
    name: "Physics",
    code: "PHY",
    objectives: [
      "Calculate motion, forces, and energy",
      "Explain circuits and magnetism",
      "Analyse waves and thermal physics",
    ],
    topics: ["Mechanics", "Energy", "Electricity", "Waves", "Thermal Physics"],
    notes: [
      "Speed = distance / time; Acceleration = change in velocity / time.",
      "Newton's second law: F = ma (newtons = kg x m/s^2).",
      "Kinetic energy = 1/2 mv^2; Gravitational PE = mgh.",
      "Ohm's law: V = IR; series current is equal, parallel voltage is equal.",
      "Wave speed: v = f x wavelength (m/s).",
    ],
  },
  {
    id: "religious-education",
    name: "Religious Education",
    code: "RE",
    objectives: [
      "Explain beliefs and practices of major religions",
      "Discuss moral issues respectfully",
      "Connect values to community life",
    ],
    topics: ["Moral Values", "World Religions", "Sacred Texts", "Community"],
    notes: [
      "Honesty builds trust; respect recognises human dignity; responsibility accepts consequences.",
      "Study world religions using accurate terms and respect for diversity.",
      "Interpret sacred texts in literary and historical context.",
      "Worship, festivals, and service express values in community life.",
    ],
  },
  {
    id: "react-development",
    name: "React Development",
    code: "REACT",
    objectives: [
      "Build reusable functional components with JSX and props",
      "Manage UI with useState and useEffect",
      "Handle events, forms, lists, and conditional rendering",
    ],
    topics: ["Components", "JSX", "Props", "State", "Hooks", "Forms", "Lists", "API", "Routing"],
    notes: [
      "Components are functions with capitalised names that return JSX.",
      "Use className in JSX; insert JavaScript expressions with curly braces {}.",
      "Props pass read-only data from parent to child; state changes with useState.",
      "useEffect handles side effects such as reading localStorage after mount.",
      "Render lists with .map() and give each item a stable unique key.",
      "Next.js App Router maps folders in app/ to URLs; [id] creates dynamic routes.",
    ],
  },
  {
    id: "flutter-dart",
    name: "Flutter and Dart",
    code: "FLT",
    objectives: [
      "Write basic Dart programs",
      "Compose Flutter UIs with widgets",
      "Manage state and navigate between screens",
    ],
    topics: ["Dart Basics", "Widgets", "Layouts", "State", "Navigation"],
    notes: [
      "Dart is strongly typed: int, double, String, bool, List<String>.",
      "StatelessWidget is immutable; StatefulWidget uses setState() to rebuild UI.",
      "Row and Column arrange children; ListView.builder builds scrollable lists.",
      "Navigator.push() opens a new screen; Navigator.pop() returns.",
    ],
  },
  {
    id: "python-programming",
    name: "Python Programming",
    code: "PY",
    objectives: [
      "Use variables, conditions, and loops",
      "Write reusable functions and work with collections",
      "Apply classes and basic data analysis",
    ],
    topics: ["Variables", "Conditionals", "Loops", "Functions", "Lists", "Dicts", "Files", "OOP", "Data Analysis"],
    notes: [
      "Python uses indentation (4 spaces) to define code blocks.",
      "input() returns a string; convert with int() or float() before calculating.",
      "if / elif / else branches run in order; for and while repeat tasks.",
      "Functions use def, parameters, and return; lists are mutable, tuples immutable.",
      "Dictionaries store key-value pairs; use with open(...) for safe file handling.",
      "Classes define attributes in __init__ and methods taking self.",
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    code: "DOPS",
    objectives: [
      "Explain DevOps culture and the SDLC",
      "Use Git and understand CI/CD pipelines",
      "Describe containers, cloud, and monitoring",
    ],
    topics: ["DevOps Culture", "Git", "CI/CD", "Docker", "Monitoring"],
    notes: [
      "DevOps unites development and operations through automation and feedback.",
      "Git workflow: status, add, commit -m, push; ignore node_modules.",
      "CI runs lint/tests/build on every push; CD keeps releases deployable.",
      "Docker packages an app and its dependencies into portable images/containers.",
      "Monitor uptime, error rates, and performance after deployment.",
    ],
  },
  {
    id: "blockchain-solidity",
    name: "Blockchain and Solidity",
    code: "BCH",
    objectives: [
      "Explain blocks, hashes, and consensus",
      "Describe wallets and smart contracts",
      "Write simple Solidity contracts safely",
    ],
    topics: ["Blockchain", "Cryptography", "Ethereum", "Solidity", "Security"],
    notes: [
      "Each block stores the hash of the previous block, making tampering visible.",
      "Hash functions are one-way; private keys sign transactions, public keys verify.",
      "Ethereum gas pays for computation and prevents infinite loops.",
      "Solidity mappings store key-value data on-chain: mapping(address => uint256).",
      "Use checks-effects-interactions to reduce reentrancy risk.",
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    code: "ML",
    objectives: [
      "Distinguish supervised and unsupervised learning",
      "Prepare data and split train/test sets",
      "Evaluate models and discuss bias",
    ],
    topics: ["Intro", "Data", "Supervised", "Unsupervised", "Evaluation"],
    notes: [
      "ML learns patterns from data rather than following explicit rules for every case.",
      "Split data into training and unseen test sets to measure generalisation.",
      "Regression predicts numbers; classification predicts categories.",
      "K-means clustering groups similar unlabelled items.",
      "Accuracy can mislead on imbalanced data; check precision, recall, and fairness.",
    ],
  },
];

// Escape PDF text characters and keep output ASCII for standard Type1 fonts.
function pdfText(text) {
  return String(text)
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function createPdf(guide) {
  const commands = [];
  let y = 790;

  function printLine(text, font = "F1", size = 10, indent = 48) {
    commands.push(`BT /${font} ${size} Tf ${indent} ${y} Td (${pdfText(text)}) Tj ET`);
    y -= size + 6;
  }

  printLine("SMART SCHOOL - STUDY GUIDE", "F2", 18);
  y -= 4;
  printLine(`${guide.name} (${guide.code})`, "F2", 13);
  printLine("World Mission High School | L5 SOD Revision Platform", "F1", 9);
  printLine("Original revision notes created for this platform (not an official exam paper).", "F1", 8);
  y -= 10;

  printLine("Learning Objectives", "F2", 12);
  for (const objective of guide.objectives) {
    for (const line of wrapText("- " + objective, 92)) printLine(line, "F1", 10, 56);
  }
  y -= 8;

  printLine("Topics Covered", "F2", 12);
  printLine(guide.topics.join(" | "), "F1", 9, 56);
  y -= 10;

  printLine("Key Revision Notes", "F2", 12);
  for (const note of guide.notes) {
    for (const line of wrapText("* " + note, 92)) printLine(line, "F1", 10, 56);
    y -= 3;
  }
  y -= 12;
  printLine("Tip: Open the Smart School platform for full lessons, exercises, and quizzes.", "F2", 9);

  const stream = commands.join("\n") + "\n";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}endstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, "ascii");
}

const outputDir = path.join(__dirname, "..", "public", "materials");
fs.mkdirSync(outputDir, { recursive: true });

for (const guide of subjects) {
  const filePath = path.join(outputDir, `${guide.id}-study-guide.pdf`);
  fs.writeFileSync(filePath, createPdf(guide));
  console.log("Created", path.relative(process.cwd(), filePath));
}
