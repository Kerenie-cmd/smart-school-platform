// Original practice and quiz questions created for this platform.
// These are NOT official national examination questions.
//
// Structure:
// {
//   id: unique string,
//   subjectId: matches an id in data/subjects.js,
//   topicId: matches a topic id in that subject,
//   difficulty: "easy" | "medium" | "hard",
//   question: string,
//   options: [4 strings],
//   correctIndex: index (0-3) of the correct option,
//   explanation: why that answer is correct,
// }
//
// React Development and Python Programming each have 10 original questions.
// Other subjects include additional questions and can be extended the same way.

import { getSubjectById } from "@/data/subjects";

function buildQuestion({ id, subjectId, topicId, difficulty, question, options, correctIndex, explanation }) {
  const subject = getSubjectById(subjectId);
  const topic = subject?.topics.find((item) => item.id === topicId);
  return {
    id,
    subjectId,
    topicId,
    topicTitle: topic?.title || "General",
    difficulty,
    question,
    options,
    correctIndex,
    explanation,
  };
}

export const questions = [
  // ---------------- React Development (10 original questions) ----------------
  buildQuestion({
    id: "react-q1",
    subjectId: "react-development",
    topicId: "components",
    difficulty: "easy",
    question: "Which statement best describes a React component?",
    options: [
      "A CSS file that styles a webpage",
      "A reusable JavaScript function that returns JSX",
      "A database table storing student records",
      "A special HTML tag created by the browser",
    ],
    correctIndex: 1,
    explanation:
      "A functional component is a JavaScript function with a capitalised name that returns JSX describing part of the UI.",
  }),
  buildQuestion({
    id: "react-q2",
    subjectId: "react-development",
    topicId: "jsx",
    difficulty: "easy",
    question: "Which attribute is used in JSX to add a CSS class?",
    options: ["class", "className", "cssClass", "classname"],
    correctIndex: 1,
    explanation:
      "JSX uses className instead of HTML's class because 'class' is a reserved word in JavaScript.",
  }),
  buildQuestion({
    id: "react-q3",
    subjectId: "react-development",
    topicId: "props",
    difficulty: "medium",
    question: "How does data normally flow through props in React?",
    options: [
      "From child component to parent component",
      "From parent component to child component only",
      "Between any two components automatically",
      "Only from localStorage into CSS",
    ],
    correctIndex: 1,
    explanation:
      "Props are read-only inputs passed from a parent to a child. A child cannot directly modify the props it receives.",
  }),
  buildQuestion({
    id: "react-q4",
    subjectId: "react-development",
    topicId: "state",
    difficulty: "easy",
    question: "Which hook lets a functional component store changing values?",
    options: ["useProps", "useState", "useStyle", "useClass"],
    correctIndex: 1,
    explanation:
      "useState returns a state value and a setter function. Calling the setter triggers a re-render with the new value.",
  }),
  buildQuestion({
    id: "react-q5",
    subjectId: "react-development",
    topicId: "hooks",
    difficulty: "medium",
    question: "What is the main purpose of useEffect?",
    options: [
      "To define CSS colours",
      "To create new HTML pages",
      "To handle side effects such as reading localStorage or fetching data",
      "To replace the return statement in a component",
    ],
    correctIndex: 2,
    explanation:
      "useEffect synchronises a component with external systems (browser APIs, timers, network requests) after render.",
  }),
  buildQuestion({
    id: "react-q6",
    subjectId: "react-development",
    topicId: "forms",
    difficulty: "medium",
    question: "Why do we call event.preventDefault() in a form's onSubmit handler?",
    options: [
      "To delete all form inputs",
      "To stop the browser's default full-page reload",
      "To make the password visible",
      "To close the browser tab",
    ],
    correctIndex: 1,
    explanation:
      "By default, submitting an HTML form reloads the page. preventDefault() lets React handle validation and state updates instead.",
  }),
  buildQuestion({
    id: "react-q7",
    subjectId: "react-development",
    topicId: "conditional",
    difficulty: "easy",
    question: "Which expression renders <Warning /> only when error is true?",
    options: [
      "{error && <Warning />}",
      "{error || <Warning />}",
      "{error = <Warning />}",
      "{!error && <Warning />}",
    ],
    correctIndex: 0,
    explanation:
      "With &&, the right-hand JSX renders only when the left-hand condition is truthy.",
  }),
  buildQuestion({
    id: "react-q8",
    subjectId: "react-development",
    topicId: "lists",
    difficulty: "medium",
    question: "What is the purpose of the key prop when rendering a list with .map()?",
    options: [
      "To encrypt the list data",
      "To give React a stable unique identity for each item",
      "To sort the list alphabetically",
      "To set the font size of each item",
    ],
    correctIndex: 1,
    explanation:
      "React uses keys to track which list items changed, were added, or were removed between renders. Stable unique IDs are best.",
  }),
  buildQuestion({
    id: "react-q9",
    subjectId: "react-development",
    topicId: "api",
    difficulty: "hard",
    question: "After calling fetch(url), what must you do to access the JSON data in the response?",
    options: [
      "Read response.text() only",
      "Call await response.json()",
      "Use localStorage.getItem()",
      "Reload the page automatically",
    ],
    correctIndex: 1,
    explanation:
      "fetch() returns a Response object; response.json() parses the body into JavaScript data (usually inside an async function with await).",
  }),
  buildQuestion({
    id: "react-q10",
    subjectId: "react-development",
    topicId: "navigation",
    difficulty: "hard",
    question: "In the Next.js App Router, which folder creates a dynamic page for /subjects/python-programming?",
    options: [
      "app/subjects/python/page.js",
      "app/subjects/[id]/page.js",
      "app/subjects/id.js/page.js",
      "pages/subjects/[id].js",
    ],
    correctIndex: 1,
    explanation:
      "Square brackets [id] capture a URL segment as a parameter, which the page reads via await params in Next.js 15+.",
  }),

  // ---------------- Python Programming (10 original questions) ----------------
  buildQuestion({
    id: "python-q1",
    subjectId: "python-programming",
    topicId: "intro",
    difficulty: "easy",
    question: "What does Python use to define a block of code inside an if statement?",
    options: ["Curly braces { }", "Semicolons ;", "Indentation (spaces)", "Parentheses ( )"],
    correctIndex: 2,
    explanation:
      "Python uses indentation (normally 4 spaces) instead of braces to group code blocks.",
  }),
  buildQuestion({
    id: "python-q2",
    subjectId: "python-programming",
    topicId: "variables",
    difficulty: "easy",
    question: "What is the data type of the value returned by input() in Python?",
    options: ["int", "float", "str", "bool"],
    correctIndex: 2,
    explanation:
      "input() always returns a string, so you must convert it with int() or float() before arithmetic.",
  }),
  buildQuestion({
    id: "python-q3",
    subjectId: "python-programming",
    topicId: "conditionals",
    difficulty: "easy",
    question: "Which keyword checks an additional condition after an if statement?",
    options: ["elseif", "elif", "otherwise", "else if"],
    correctIndex: 1,
    explanation:
      "Python uses elif (short for 'else if') for extra conditions, followed by an optional else.",
  }),
  buildQuestion({
    id: "python-q4",
    subjectId: "python-programming",
    topicId: "loops",
    difficulty: "medium",
    question: "What does range(1, 6) produce in a for loop?",
    options: ["1, 2, 3, 4, 5, 6", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4, 5", "6, 5, 4, 3, 2, 1"],
    correctIndex: 2,
    explanation:
      "range(start, stop) includes the start and stops BEFORE stop, so range(1, 6) gives 1 through 5.",
  }),
  buildQuestion({
    id: "python-q5",
    subjectId: "python-programming",
    topicId: "functions",
    difficulty: "medium",
    question: "What does a function return if it has no return statement?",
    options: ["0", "None", "False", "An empty string"],
    correctIndex: 1,
    explanation:
      "In Python, reaching the end of a function without hitting return produces the special value None.",
  }),
  buildQuestion({
    id: "python-q6",
    subjectId: "python-programming",
    topicId: "lists-tuples",
    difficulty: "easy",
    question: "Which collection is immutable (cannot be changed after creation)?",
    options: ["list", "tuple", "dictionary", "set"],
    correctIndex: 1,
    explanation:
      "Tuples use parentheses and are immutable; lists, dictionaries, and sets can be modified after creation.",
  }),
  buildQuestion({
    id: "python-q7",
    subjectId: "python-programming",
    topicId: "dicts-sets",
    difficulty: "medium",
    question: "Which method safely reads a dictionary key without raising KeyError if it is missing?",
    options: ["dict[key]", "dict.find(key)", "dict.get(key, default)", "dict.read(key)"],
    correctIndex: 2,
    explanation:
      "dict.get(key, default) returns the value if present, or the given default (None if omitted) instead of raising KeyError.",
  }),
  buildQuestion({
    id: "python-q8",
    subjectId: "python-programming",
    topicId: "files",
    difficulty: "medium",
    question: "Why is the 'with' statement recommended when opening files?",
    options: [
      "It makes the file read-only",
      "It automatically closes the file even if an error occurs",
      "It compresses the file",
      "It converts the file to JSON",
    ],
    correctIndex: 1,
    explanation:
      "A context manager ('with open(...) as f') guarantees the file is closed properly when the block ends.",
  }),
  buildQuestion({
    id: "python-q9",
    subjectId: "python-programming",
    topicId: "oop",
    difficulty: "hard",
    question: "What is the purpose of self as the first parameter of a class method?",
    options: [
      "It refers to the current object instance",
      "It means the method is private",
      "It imports the standard library",
      "It creates a new class",
    ],
    correctIndex: 0,
    explanation:
      "self refers to the specific object the method was called on, allowing access to its attributes such as self.name.",
  }),
  buildQuestion({
    id: "python-q10",
    subjectId: "python-programming",
    topicId: "data-analysis",
    difficulty: "hard",
    question: "In pandas, what does df.groupby('subject')['score'].mean() calculate?",
    options: [
      "The overall average score across all rows",
      "The average score for each subject group",
      "The number of subjects in the DataFrame",
      "The highest score overall",
    ],
    correctIndex: 1,
    explanation:
      "groupby splits rows by subject, then ['score'].mean() computes a separate average score for each group.",
  }),

  // ---------------- Mathematics (additional questions) ----------------
  buildQuestion({
    id: "math-q1",
    subjectId: "mathematics",
    topicId: "algebra",
    difficulty: "easy",
    question: "Simplify 2(3x + 4) − 5x.",
    options: ["x + 8", "6x + 8", "x + 4", "11x + 8"],
    correctIndex: 0,
    explanation: "Expand: 6x + 8 − 5x, then collect like terms: (6x − 5x) + 8 = x + 8.",
  }),
  buildQuestion({
    id: "math-q2",
    subjectId: "mathematics",
    topicId: "functions",
    difficulty: "medium",
    question: "In y = mx + c, what does m represent?",
    options: ["The y-intercept", "The gradient", "The x-axis", "The area"],
    correctIndex: 1,
    explanation: "m is the gradient (rate of change), while c is the y-intercept.",
  }),
  buildQuestion({
    id: "math-q3",
    subjectId: "mathematics",
    topicId: "geometry",
    difficulty: "medium",
    question: "What is the sum of the interior angles of a pentagon?",
    options: ["360°", "540°", "720°", "180°"],
    correctIndex: 1,
    explanation: "Use (n − 2) × 180° with n = 5: 3 × 180° = 540°.",
  }),

  // ---------------- Physics (additional questions) ----------------
  buildQuestion({
    id: "phy-q1",
    subjectId: "physics",
    topicId: "mechanics",
    difficulty: "easy",
    question: "A car travels 120 m in 8 s. What is its average speed?",
    options: ["12 m/s", "15 m/s", "20 m/s", "960 m/s"],
    correctIndex: 1,
    explanation: "speed = distance ÷ time = 120 ÷ 8 = 15 m/s.",
  }),
  buildQuestion({
    id: "phy-q2",
    subjectId: "physics",
    topicId: "electricity",
    difficulty: "medium",
    question: "A 6 Ω resistor has 12 V across it. What current flows through it?",
    options: ["0.5 A", "2 A", "18 A", "72 A"],
    correctIndex: 1,
    explanation: "Ohm's law: I = V ÷ R = 12 ÷ 6 = 2 A.",
  }),
  buildQuestion({
    id: "phy-q3",
    subjectId: "physics",
    topicId: "waves",
    difficulty: "medium",
    question: "A wave has frequency 50 Hz and wavelength 4 m. What is its speed?",
    options: ["12.5 m/s", "46 m/s", "200 m/s", "54 m/s"],
    correctIndex: 2,
    explanation: "v = f × λ = 50 × 4 = 200 m/s.",
  }),
];

export function getQuestionsBySubject(subjectId) {
  return questions.filter((item) => item.subjectId === subjectId);
}

export function getQuestionTopics(subjectId) {
  return Array.from(
    new Set(getQuestionsBySubject(subjectId).map((item) => item.topicId))
  );
}
