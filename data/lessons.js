import { getSubjectById } from "@/data/subjects";

// Lessons are organised by subject and topic.
// To add a lesson, call makeLesson() with a unique id and matching subjectId/topicId.
function makeLesson({
  id,
  subjectId,
  topicId,
  title,
  summary,
  notes,
  example,
  exercise,
  readMinutes = 8,
  resources,
}) {
  const subject = getSubjectById(subjectId);
  const topic = subject?.topics.find((item) => item.id === topicId);

  return {
    id,
    subjectId,
    topicId,
    topicTitle: topic?.title || "General",
    title,
    summary,
    readMinutes,
    objectives: topic?.subtopics || [],
    notes,
    example,
    exercise,
    resources: resources || subject?.resources || [],
  };
}

export const lessons = [
  // ---------------- Mathematics ----------------
  makeLesson({
    id: "math-algebra-basics",
    subjectId: "mathematics",
    topicId: "algebra",
    title: "Algebraic Expressions and Simplification",
    summary: "Learn to combine like terms, substitute values, and simplify expressions.",
    notes: [
      { heading: "What is an algebraic expression?", body: "An algebraic expression combines numbers, variables, and operations such as +, −, ×, and ÷. For example, 3x + 5 has the variable x, the coefficient 3, and the constant 5.\nLike terms have the same variable raised to the same power, so 3x and 7x can be combined, but 3x and 3x² cannot." },
      { heading: "Simplifying step by step", body: "First remove brackets using the distributive rule, then collect like terms. Always keep the sign in front of each term when moving it. To evaluate an expression, replace each variable with the given number and follow the order of operations." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "Simplify: 2(3x + 4) − 5x\n= 6x + 8 − 5x\n= (6x − 5x) + 8\n= x + 8\n\nIf x = 3, then x + 8 = 11.",
    },
    exercise: "Simplify 4(2a − 3) + 3a, then evaluate your answer when a = 5.",
  }),
  makeLesson({
    id: "math-linear-equations",
    subjectId: "mathematics",
    topicId: "algebra",
    title: "Solving Linear Equations",
    summary: "Use inverse operations to solve equations with the unknown on one or both sides.",
    notes: [
      { heading: "Keeping the balance", body: "An equation is like a balanced scale. Whatever you do to one side, you must do to the other side. To undo addition, subtract; to undo multiplication, divide." },
      { heading: "Unknowns on both sides", body: "Collect variable terms on one side and constants on the other. Check your answer by substituting it back into the original equation." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "Solve: 3x + 7 = 2x + 15\n3x − 2x = 15 − 7\nx = 8\nCheck: 3(8) + 7 = 31 and 2(8) + 15 = 31 ✓",
    },
    exercise: "Solve 5y − 4 = 2y + 11 and check your solution.",
  }),
  makeLesson({
    id: "math-functions",
    subjectId: "mathematics",
    topicId: "functions",
    title: "Linear Functions and Gradients",
    summary: "Understand y = mx + c, calculate gradients, and sketch straight-line graphs.",
    notes: [
      { heading: "The straight-line equation", body: "In y = mx + c, m is the gradient (steepness) and c is the y-intercept (where the line crosses the y-axis). A positive gradient slopes upward from left to right; a negative gradient slopes downward." },
      { heading: "Finding the gradient", body: "Gradient = change in y ÷ change in x between two points. Parallel lines have equal gradients, while perpendicular lines have gradients whose product is −1." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "Find the gradient through (1, 3) and (4, 12):\nm = (12 − 3) ÷ (4 − 1) = 9 ÷ 3 = 3\nIf the y-intercept is 0, the equation is y = 3x.",
    },
    exercise: "Find the gradient of the line through (2, 5) and (6, 13), then write an equation if c = −1.",
  }),
  makeLesson({
    id: "math-geometry",
    subjectId: "mathematics",
    topicId: "geometry",
    title: "Angles, Triangles and Polygons",
    summary: "Apply angle rules for triangles, parallel lines, and regular polygons.",
    notes: [
      { heading: "Core angle facts", body: "Angles on a straight line add to 180°, angles around a point add to 360°, and the interior angles of a triangle add to 180°. In a polygon with n sides, the interior angle sum is (n − 2) × 180°." },
      { heading: "Isosceles and exterior angles", body: "An isosceles triangle has two equal sides and two equal base angles. An exterior angle of a triangle equals the sum of the two opposite interior angles." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "An isosceles triangle has a vertex angle of 40°.\nBase angles = (180° − 40°) ÷ 2 = 70° each.\n\nInterior sum of a pentagon (n = 5):\n(5 − 2) × 180° = 540°.",
    },
    exercise: "Find each interior angle of a regular hexagon (6 sides).",
  }),
  makeLesson({
    id: "math-statistics",
    subjectId: "mathematics",
    topicId: "statistics",
    title: "Mean, Median, Mode and Probability",
    summary: "Summarise data sets and calculate simple theoretical probabilities.",
    notes: [
      { heading: "Measures of central tendency", body: "Mean = total of values ÷ number of values. Median is the middle value after sorting (average of the two middle values for an even count). Mode is the value that occurs most often." },
      { heading: "Probability basics", body: "Probability = favourable outcomes ÷ total possible outcomes, always between 0 and 1. The probabilities of all possible outcomes add up to 1." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "Data: 4, 7, 7, 9, 13\nMean = (4+7+7+9+13) ÷ 5 = 40 ÷ 5 = 8\nMedian = 7, Mode = 7\n\nProbability of rolling an even number on a fair die:\n3 even numbers ÷ 6 total = 3/6 = 1/2.",
    },
    exercise: "Find the mean, median and mode of 12, 15, 11, 15, 17, 10.",
  }),

  // ---------------- English ----------------
  makeLesson({
    id: "eng-tenses",
    subjectId: "english",
    topicId: "grammar",
    title: "Verb Tenses and Agreement",
    summary: "Use past, present, and future tenses accurately and match subjects with verbs.",
    notes: [
      { heading: "Main tenses", body: "The simple present describes habits and facts (She studies every day). The present continuous describes actions happening now (She is studying). The simple past describes completed actions (She studied yesterday). The future with 'will' expresses decisions or predictions." },
      { heading: "Subject–verb agreement", body: "Singular subjects take singular verbs (He goes), and plural subjects take plural verbs (They go). Watch out for phrases between the subject and verb: 'The list of topics is long' — the subject is 'list', not 'topics'." },
    ],
    example: {
      title: "Example",
      language: "text",
      code: "Incorrect: She go to school every day.\nCorrect:   She goes to school every day.\n\nIncorrect: They was revising last night.\nCorrect:   They were revising last night.",
    },
    exercise: "Rewrite these in the simple past: (a) He writes an essay. (b) They are playing football.",
  }),
  makeLesson({
    id: "eng-comprehension",
    subjectId: "english",
    topicId: "comprehension",
    title: "Reading Comprehension: Main Idea and Inference",
    summary: "Identify explicit facts, main ideas, and meanings implied by the writer.",
    notes: [
      { heading: "Finding the main idea", body: "Look at the first and last sentences of a paragraph and repeated keywords. The main idea is what the whole paragraph is mostly about, not just one small detail." },
      { heading: "Making inferences", body: "An inference is a logical conclusion based on evidence plus what you already know. Always support an inference with a quotation or detail from the text; never guess without evidence." },
    ],
    example: {
      title: "Example",
      language: "text",
      code: "Text: 'Amina packed her umbrella before leaving, even though the sky looked clear.'\nInference: She believed it might rain later.\nEvidence: She packed an umbrella.",
    },
    exercise: "Read a short paragraph from a news article and write one main idea and one supported inference.",
  }),
  makeLesson({
    id: "eng-essay",
    subjectId: "english",
    topicId: "writing",
    title: "Writing a Structured Essay",
    summary: "Plan an introduction, body paragraphs, and a conclusion with clear arguments.",
    notes: [
      { heading: "Essay structure", body: "An introduction presents the topic and your thesis (main argument). Each body paragraph begins with a topic sentence, gives evidence or examples, and explains how they support your argument. The conclusion restates your position and gives a final thought." },
      { heading: "Cohesion and style", body: "Use linking words such as 'however', 'therefore', 'for example', and 'in addition'. Avoid repeating the same vocabulary, and keep formal language in academic essays." },
    ],
    example: {
      title: "Topic sentence example",
      language: "text",
      code: "Weak:  'Technology is good.'\nStrong: 'Digital libraries improve access to learning materials for students in rural schools.'\n\nSupport: 'For example, a student can download past papers without travelling to a town library.'",
    },
    exercise: "Write a 5-sentence paragraph arguing that student notebooks help revision, with one example.",
  }),
  makeLesson({
    id: "eng-formal-letter",
    subjectId: "english",
    topicId: "writing",
    title: "Formal Letters and Emails",
    summary: "Write polite, clear formal correspondence with correct layout.",
    notes: [
      { heading: "Layout", body: "Include your address, the date, the recipient's address, a subject line, a formal greeting (Dear Sir/Madam), clear paragraphs, a formal closing (Yours faithfully), and your name." },
      { heading: "Tone", body: "State your purpose in the first sentence. Use polite requests ('I would be grateful if...') and avoid slang or contractions." },
    ],
    example: {
      title: "Opening sentence",
      language: "text",
      code: "Subject: Request for Past Examination Papers\n\nDear Sir/Madam,\nI am writing to request access to the 2024 national examination papers for Mathematics.",
    },
    exercise: "Write a short formal email to your school requesting extra library study hours.",
  }),
  makeLesson({
    id: "eng-poetry",
    subjectId: "english",
    topicId: "literature",
    title: "Analysing Poetry",
    summary: "Explore imagery, rhythm, rhyme, and theme in a poem.",
    notes: [
      { heading: "Literary devices", body: "Imagery creates a picture in the reader's mind. A simile compares using 'like' or 'as'; a metaphor states one thing is another. Personification gives human qualities to non-human things. Alliteration repeats initial consonant sounds." },
      { heading: "Writing an analysis", body: "State the theme, quote short phrases, explain the effect of the device, and link it back to the poet's message. Always explain, not just identify." },
    ],
    example: {
      title: "Example",
      language: "text",
      code: "Line: 'The wind whispered through the empty halls'\nDevice: Personification ('whispered')\nEffect: Creates a quiet, slightly mysterious mood and makes the setting feel alive.",
    },
    exercise: "Choose a poem from your syllabus and identify two devices with their effects.",
  }),

  // ---------------- Physics ----------------
  makeLesson({
    id: "phy-motion",
    subjectId: "physics",
    topicId: "mechanics",
    title: "Motion, Speed and Acceleration",
    summary: "Calculate speed, acceleration, and interpret distance–time graphs.",
    notes: [
      { heading: "Speed and velocity", body: "Speed = distance ÷ time (m/s). Velocity is speed in a stated direction, so it is a vector. Average speed for a whole journey = total distance ÷ total time, not the average of two speeds." },
      { heading: "Acceleration", body: "Acceleration = change in velocity ÷ time (m/s²). On a distance–time graph, the gradient gives speed; a horizontal line means the object is stationary. On a velocity–time graph, the gradient gives acceleration and the area under the graph gives distance." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "A car travels 120 m in 8 s.\nSpeed = 120 ÷ 8 = 15 m/s.\nIt then slows from 15 m/s to 5 m/s in 4 s:\nAcceleration = (5 − 15) ÷ 4 = −2.5 m/s² (deceleration).",
    },
    exercise: "A runner covers 400 m in 50 s. Find the average speed and convert it to km/h.",
  }),
  makeLesson({
    id: "phy-forces",
    subjectId: "physics",
    topicId: "mechanics",
    title: "Forces and Newton's Laws",
    summary: "Explain resultant force, balanced forces, and F = ma.",
    notes: [
      { heading: "Resultant force", body: "Forces in the same direction add; forces in opposite directions subtract. If the resultant force is zero, the object is either at rest or moving at constant velocity." },
      { heading: "Newton's laws", body: "First law: an object stays at rest or in uniform motion unless a resultant force acts. Second law: F = ma (force in newtons, mass in kg, acceleration in m/s²). Third law: for every action force there is an equal and opposite reaction force on a different object." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "A 4 kg box accelerates at 3 m/s².\nF = ma = 4 × 3 = 12 N.\n\nTwo forces act opposite: 20 N right and 14 N left.\nResultant = 20 − 14 = 6 N right.",
    },
    exercise: "A 10 kg trolley has a 25 N resultant force. Find its acceleration.",
  }),
  makeLesson({
    id: "phy-energy",
    subjectId: "physics",
    topicId: "energy",
    title: "Work, Energy and Efficiency",
    summary: "Calculate kinetic energy, potential energy, work done, and efficiency.",
    notes: [
      { heading: "Energy forms", body: "Kinetic energy = ½mv². Gravitational potential energy = mgh (g ≈ 9.8 m/s² or 10 N/kg in school problems). Energy is conserved: it is transferred, not created or destroyed." },
      { heading: "Work and efficiency", body: "Work done = force × distance in the direction of the force (joules). Power = work ÷ time (watts). Efficiency = (useful output ÷ total input) × 100%." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "A 2 kg ball moves at 5 m/s:\nKE = ½ × 2 × 5² = 25 J.\n\nA machine uses 500 J and delivers 350 J useful energy:\nEfficiency = (350 ÷ 500) × 100% = 70%.",
    },
    exercise: "Calculate the GPE of a 5 kg object lifted 3 m (use g = 10 N/kg).",
  }),
  makeLesson({
    id: "phy-electricity",
    subjectId: "physics",
    topicId: "electricity",
    title: "Current, Voltage and Resistance",
    summary: "Apply Ohm's law and compare series and parallel circuits.",
    notes: [
      { heading: "Ohm's law", body: "V = IR, where V is potential difference (volts), I is current (amperes), and R is resistance (ohms). Current is measured in series with an ammeter; voltage is measured in parallel with a voltmeter." },
      { heading: "Series vs parallel", body: "In series, current is the same everywhere and voltages add up; total resistance = R₁ + R₂. In parallel, voltage is the same across each branch and currents add up; adding branches lowers total resistance." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "A 6 Ω resistor has 12 V across it.\nI = V ÷ R = 12 ÷ 6 = 2 A.\n\nTwo 4 Ω resistors in series give R_total = 8 Ω.",
    },
    exercise: "A 3 A current flows through a 5 Ω resistor. Find the voltage across it.",
  }),
  makeLesson({
    id: "phy-waves",
    subjectId: "physics",
    topicId: "waves",
    title: "Wave Properties and the Wave Equation",
    summary: "Describe amplitude, wavelength, frequency, and use v = fλ.",
    notes: [
      { heading: "Describing waves", body: "Amplitude is the maximum displacement from the rest position. Wavelength (λ) is the distance between two consecutive crests. Frequency (f) is the number of waves passing a point per second, measured in hertz (Hz)." },
      { heading: "Wave speed", body: "Wave speed v = f × λ (m/s). Sound and light can be reflected, refracted, and diffracted. Light travels much faster than sound, which is why you see lightning before hearing thunder." },
    ],
    example: {
      title: "Worked example",
      language: "text",
      code: "A wave has frequency 50 Hz and wavelength 4 m.\nv = fλ = 50 × 4 = 200 m/s.",
    },
    exercise: "A sound wave has frequency 340 Hz and speed 340 m/s. Find its wavelength.",
  }),

  // ---------------- Religious Education ----------------
  makeLesson({
    id: "re-values",
    subjectId: "religious-education",
    topicId: "values",
    title: "Honesty, Respect and Responsibility",
    summary: "Explore how moral values guide personal choices and community life.",
    notes: [
      { heading: "Why values matter", body: "Moral values are principles that help people decide what is right. Honesty builds trust, respect recognises the dignity of others, and responsibility means accepting the consequences of our actions." },
      { heading: "Applying values", body: "When values conflict, consider the effects on others, your duties, and the example you set. Reflection and discussion help us make fair decisions in real situations." },
    ],
    example: {
      title: "Scenario",
      language: "text",
      code: "A friend asks you to copy their homework.\nHonesty: refuse to present copied work as your own.\nRespect: explain kindly without insulting them.\nResponsibility: offer to study together instead.",
    },
    exercise: "Describe a school situation where honesty and kindness must work together. What would you do?",
  }),
  makeLesson({
    id: "re-world-religions",
    subjectId: "religious-education",
    topicId: "world-religions",
    title: "An Overview of World Religions",
    summary: "Compare key beliefs and practices of Christianity, Islam, and other traditions.",
    notes: [
      { heading: "Studying religions respectfully", body: "World religions include Christianity, Islam, Hinduism, Buddhism, Judaism, and others. Study them using accurate terms and avoid stereotypes or mockery." },
      { heading: "Shared themes", body: "Many traditions teach compassion, justice, stewardship of creation, and care for the vulnerable, while expressing these through different beliefs, worship, and festivals." },
    ],
    example: {
      title: "Comparison prompt",
      language: "text",
      code: "Compare how two traditions mark a major festival:\n• What story or event is remembered?\n• What actions or rituals take place?\n• What values does the festival emphasise?",
    },
    exercise: "Choose two festivals from different traditions and list one similarity and one difference.",
  }),
  makeLesson({
    id: "re-scriptures",
    subjectId: "religious-education",
    topicId: "scriptures",
    title: "Sacred Texts and Interpretation",
    summary: "Learn how sacred writings are structured and interpreted in context.",
    notes: [
      { heading: "Context matters", body: "Sacred texts were written in particular historical and cultural settings. Reading a passage responsibly means considering its surrounding verses, literary style (poetry, narrative, law, parable), and how communities understand it today." },
      { heading: "From text to action", body: "Many believers use teachings as guidance for prayer, worship, and ethical behaviour. Discuss interpretations with humility and respect for differing views." },
    ],
    example: {
      title: "Interpretation steps",
      language: "text",
      code: "1. Identify the book, chapter, and literary type.\n2. Summarise what the passage says.\n3. Explain what it teaches about values or belief.\n4. Give one modern application.",
    },
    exercise: "Pick a short passage from your syllabus and complete the four interpretation steps.",
  }),
  makeLesson({
    id: "re-community",
    subjectId: "religious-education",
    topicId: "community",
    title: "Worship, Festivals and Service",
    summary: "Understand how faith communities express belief and serve society.",
    notes: [
      { heading: "Communal expression", body: "Worship, festivals, and rituals bring communities together and mark important stages of life. They help transmit values and identity across generations." },
      { heading: "Service and citizenship", body: "Many religious communities run schools, clinics, and charity projects. Interfaith cooperation can strengthen social harmony when people work together for the common good." },
    ],
    example: {
      title: "Example",
      language: "text",
      code: "A community food bank organised by several local churches and mosques:\n• Expresses care for neighbours in need\n• Promotes cooperation across traditions\n• Demonstrates faith in practical action",
    },
    exercise: "Identify one community service project in your area and explain the values behind it.",
  }),

  // ---------------- React Development ----------------
  makeLesson({
    id: "react-intro",
    subjectId: "react-development",
    topicId: "intro",
    title: "Introduction to React",
    summary: "Understand what React is, why components matter, and how a Next.js project is structured.",
    notes: [
      { heading: "What is React?", body: "React is a JavaScript library for building user interfaces. Instead of manually changing the HTML DOM, you describe what the UI should look like for a given state, and React updates the page efficiently when state changes." },
      { heading: "Component thinking", body: "A React app is built from small, reusable pieces called components. For example, a SubjectCard component can be rendered once for each subject in a list, passing different data through props. This project uses Next.js, a React framework that adds file-based routing, layouts, and server rendering." },
    ],
    example: {
      title: "A simple React component",
      language: "jsx",
      code: "export default function Greeting({ name }) {\n  return <h1>Welcome, {name}!</h1>;\n}",
    },
    exercise: "Explain in your own words the difference between a React component and a normal HTML file.",
  }),
  makeLesson({
    id: "react-components",
    subjectId: "react-development",
    topicId: "components",
    title: "Functional Components and Composition",
    summary: "Create reusable functions that return JSX and combine them into larger interfaces.",
    notes: [
      { heading: "Functional components", body: "In modern React, a component is a JavaScript function whose name starts with a capital letter and which returns JSX. File names are usually PascalCase, such as SubjectCard.js." },
      { heading: "Composition", body: "Components can render other components. In this platform, DashboardPage renders StatCard four times with different props, so the layout stays consistent and easy to maintain." },
    ],
    example: {
      title: "Using a component",
      language: "jsx",
      code: "function StatCard({ label, value }) {\n  return <p>{label}: {value}</p>;\n}\n\n// Reuse it with different props:\n<StatCard label=\"Subjects\" value={10} />\n<StatCard label=\"Quizzes\" value={3} />",
    },
    exercise: "Write a component called Badge that displays a text prop inside a styled span.",
  }),
  makeLesson({
    id: "react-jsx",
    subjectId: "react-development",
    topicId: "jsx",
    title: "JSX Syntax Rules",
    summary: "Learn className, JavaScript expressions in braces, and valid JSX structure.",
    notes: [
      { heading: "JSX basics", body: "JSX looks like HTML but is compiled into JavaScript. Use className instead of class, htmlFor instead of for, and close all tags (including <img />). One component must return a single parent element, or a fragment <>...</>." },
      { heading: "Expressions", body: "Curly braces { } let you insert JavaScript expressions: variables, calculations, ternary conditions, and .map() output. Comments inside JSX use {/* comment */}." },
    ],
    example: {
      title: "JSX example",
      language: "jsx",
      code: "const total = 10;\n\nreturn (\n  <div className=\"card\">\n    <h2>{`Total subjects: ${total}`}</h2>\n    {total > 5 && <p>Plenty to study!</p>}\n  </div>\n);",
    },
    exercise: "Find three examples of className and curly-brace expressions in components/Navbar.js.",
  }),
  makeLesson({
    id: "react-props",
    subjectId: "react-development",
    topicId: "props",
    title: "Props: Passing Data Between Components",
    summary: "Pass read-only data from a parent component to a child component.",
    notes: [
      { heading: "Props are inputs", body: "Props are arguments passed to a component like HTML attributes: <SubjectCard subject={item} />. Inside the component, destructure them: function SubjectCard({ subject }) { ... }. Props flow one way — from parent to child." },
      { heading: "Immutability", body: "A child should never modify its props. If the child needs to change data, the parent passes a callback function as a prop (for example onChange={handleChange} in SearchBar)." },
    ],
    example: {
      title: "Parent to child",
      language: "jsx",
      code: "// Parent\n<ProgressBar value={75} label=\"Course progress\" />\n\n// Child (components/ProgressBar.js)\nexport default function ProgressBar({ value, label }) {\n  return <p>{label}: {value}%</p>;\n}",
    },
    exercise: "Look at components/LessonCard.js and list every prop it receives and where each is displayed.",
  }),
  makeLesson({
    id: "react-state",
    subjectId: "react-development",
    topicId: "state",
    title: "State with useState",
    summary: "Store changing values like form inputs, search terms, and selected answers.",
    notes: [
      { heading: "Why state?", body: "Props do not change inside a component. When data must change over time (an input value, an error message, a quiz answer), use useState: const [value, setValue] = useState(initialValue). Calling setValue triggers a re-render with the new value." },
      { heading: "Functional updates", body: "When the new state depends on the old state, use a function: setForm((previous) => ({ ...previous, [name]: value })). This avoids stale values when several updates happen quickly." },
    ],
    example: {
      title: "Controlled input",
      language: "jsx",
      code: "const [search, setSearch] = useState(\"\");\n\n<input\n  value={search}\n  onChange={(event) => setSearch(event.target.value)}\n/>;\n<p>You typed: {search}</p>",
    },
    exercise: "In app/login/page.js, identify all useState variables and explain what triggers each to change.",
  }),
  makeLesson({
    id: "react-hooks",
    subjectId: "react-development",
    topicId: "hooks",
    title: "React Hooks: useEffect and Side Effects",
    summary: "Use useEffect to synchronise with browser APIs such as localStorage.",
    notes: [
      { heading: "What is a side effect?", body: "A side effect is anything that reaches outside the component's render: reading localStorage, setting a timer, fetching data, or adding an event listener. useEffect runs after render so it cannot block the UI." },
      { heading: "Dependencies and cleanup", body: "The dependency array controls when the effect runs: [] means once after mount; [router] means again when router changes. Returning a cleanup function (like clearTimeout) prevents work after the component unmounts. Never read localStorage during server-side rendering — guard with typeof window !== \"undefined\" or run in useEffect." },
    ],
    example: {
      title: "Reading localStorage safely",
      language: "jsx",
      code: "useEffect(() => {\n  const timer = setTimeout(() => {\n    setUser(getCurrentUser());\n  }, 0);\n  return () => clearTimeout(timer);\n}, []);",
    },
    exercise: "Explain why app/dashboard/page.js uses setTimeout inside useEffect before calling setState.",
  }),
  makeLesson({
    id: "react-forms",
    subjectId: "react-development",
    topicId: "forms",
    title: "Controlled Forms and Events",
    summary: "Build forms where React state is the single source of truth for inputs.",
    notes: [
      { heading: "Controlled inputs", body: "A controlled input gets its value from state and updates state in onChange. That makes validation, error messages, and resetting easy because React always knows the current value." },
      { heading: "Submit handling", body: "Use onSubmit on the <form> and call event.preventDefault() to stop the browser's default page reload. Then validate the values before saving." },
    ],
    example: {
      title: "Controlled form pattern",
      language: "jsx",
      code: "const [email, setEmail] = useState(\"\");\n\nfunction handleSubmit(event) {\n  event.preventDefault();\n  if (!email.includes(\"@\")) setError(\"Enter a valid email\");\n}\n\n<form onSubmit={handleSubmit}>\n  <input value={email} onChange={(e) => setEmail(e.target.value)} />\n</form>",
    },
    exercise: "Trace what happens when a user types into the email field on /register, then clicks Register.",
  }),
  makeLesson({
    id: "react-conditional",
    subjectId: "react-development",
    topicId: "conditional",
    title: "Conditional Rendering",
    summary: "Show different UI for errors, empty results, loading states, and quiz feedback.",
    notes: [
      { heading: "Common patterns", body: "Use && for 'show only when true' (error && <Alert />), ternary ? : for two branches (loading ? \"Loading...\" : <Content />), and early return when a page must stop rendering (if (!user) return null)." },
      { heading: "User feedback", body: "Conditional rendering makes apps feel responsive: display validation errors, empty search messages, loading spinners, and correct/incorrect answer highlights at the right moment." },
    ],
    example: {
      title: "Three branches",
      language: "jsx",
      code: "{loading ? (\n  <p>Loading...</p>\n) : error ? (\n  <p className=\"text-red-700\">{error}</p>\n) : (\n  <p>Results are ready.</p>\n)}",
    },
    exercise: "Find two conditional rendering examples in app/dashboard/page.js and explain their conditions.",
  }),
  makeLesson({
    id: "react-lists",
    subjectId: "react-development",
    topicId: "lists",
    title: "Lists and Keys",
    summary: "Render collections with .map() and choose stable, unique keys.",
    notes: [
      { heading: "Mapping arrays", body: "Use data.map((item) => <Component key={item.id} ... />). React uses the key to track which items changed, were added, or were removed between renders." },
      { heading: "Good vs bad keys", body: "Use a stable unique ID such as item.id. Avoid array indexes when the list can be reordered, filtered, or inserted into — indexes can cause React to reuse the wrong component state." },
    ],
    example: {
      title: "Subject list",
      language: "jsx",
      code: "{subjects.map((subject) => (\n  <SubjectCard key={subject.id} subject={subject} />\n))}",
    },
    exercise: "In app/dashboard/page.js, find a list that uses an index in its key and explain why a timestamp was combined with it.",
  }),
  makeLesson({
    id: "react-api",
    subjectId: "react-development",
    topicId: "api",
    title: "API Integration with fetch()",
    summary: "Request remote data in useEffect and handle loading and error states.",
    notes: [
      { heading: "The fetch lifecycle", body: "A typical data flow sets loading to true, calls fetch(url), checks response.ok, parses JSON with await response.json(), stores the result in state, and finally sets loading to false. Always handle network errors in catch." },
      { heading: "Route Handlers in Next.js", body: "Next.js can also expose your own API endpoints using app/api/.../route.js. A Route Handler exports GET/POST functions and is useful when you need server-side logic, such as validating data before saving to a database." },
    ],
    example: {
      title: "Fetch pattern",
      language: "jsx",
      code: "useEffect(() => {\n  let cancelled = false;\n  fetch(\"/api/subjects\")\n    .then((res) => {\n      if (!res.ok) throw new Error(\"Request failed\");\n      return res.json();\n    })\n    .then((data) => { if (!cancelled) setSubjects(data); })\n    .catch((err) => { if (!cancelled) setError(err.message); });\n  return () => { cancelled = true; };\n}, []);",
    },
    exercise: "Explain what response.ok checks and why the cleanup sets cancelled = true.",
  }),
  makeLesson({
    id: "react-navigation",
    subjectId: "react-development",
    topicId: "navigation",
    title: "Navigation and Dynamic Routes in Next.js",
    summary: "Compare React Router with the Next.js App Router and dynamic [id] pages.",
    notes: [
      { heading: "Next.js file-based routing", body: "In the App Router, folders inside app/ define URLs. app/subjects/page.js is /subjects, and app/subjects/[id]/page.js matches /subjects/mathematics, /subjects/python-programming, and so on. Link from next/link navigates without a full page reload." },
      { heading: "Server vs Client Components", body: "By default, App Router pages are Server Components (they can run on the server and send less JavaScript). Add \"use client\" when a component needs hooks, event handlers, or browser APIs. React Router is a separate library often used in plain React SPAs; Next.js provides routing built-in." },
    ],
    example: {
      title: "Dynamic link",
      language: "jsx",
      code: "<Link href={`/subjects/${subject.id}`}>{subject.name}</Link>\n\n// app/subjects/[id]/page.js receives params:\nexport default async function SubjectPage({ params }) {\n  const { id } = await params;\n  return <h1>Subject: {id}</h1>;\n}",
    },
    exercise: "List three differences between React and Next.js (routing, rendering, project structure).",
  }),

  // ---------------- Flutter and Dart ----------------
  makeLesson({
    id: "flutter-dart-basics",
    subjectId: "flutter-dart",
    topicId: "dart-basics",
    title: "Dart Variables, Types and Functions",
    summary: "Write type-safe Dart code with variables, control flow, and functions.",
    notes: [
      { heading: "Variables and null safety", body: "Dart is strongly typed: int, double, String, bool, and List<String>. Use var to infer a type, and add ? to allow null (String? nickname). final is set once; const must be known at compile time." },
      { heading: "Functions", body: "Functions can specify parameter and return types: int add(int a, int b) { return a + b; }. Arrow syntax => is shorthand for a single-expression function." },
    ],
    example: {
      title: "Dart example",
      language: "dart",
      code: "void main() {\n  String student = 'Amina';\n  int score = 85;\n  print('$student scored $score%');\n}\n\nint add(int a, int b) => a + b;",
    },
    exercise: "Write a Dart function that returns 'Pass' when a mark is 50 or above, otherwise 'Revise'.",
  }),
  makeLesson({
    id: "flutter-widgets",
    subjectId: "flutter-dart",
    topicId: "widgets",
    title: "Stateless and Stateful Widgets",
    summary: "Understand Flutter's widget tree and when state is needed.",
    notes: [
      { heading: "Everything is a widget", body: "Flutter UIs are built from widgets describing what should appear. StatelessWidget is immutable — its build method depends only on its constructor inputs. StatefulWidget has a separate State object that can call setState() to rebuild the UI." },
      { heading: "MaterialApp and Scaffold", body: "MaterialApp provides navigation, themes, and Material widgets. Scaffold gives a standard screen structure with appBar, body, and floatingActionButton." },
    ],
    example: {
      title: "Stateless widget",
      language: "dart",
      code: "class TitleText extends StatelessWidget {\n  const TitleText(this.text, {super.key});\n  final String text;\n\n  @override\n  Widget build(BuildContext context) {\n    return Text(text, style: const TextStyle(fontSize: 22));\n  }\n}",
    },
    exercise: "Explain when you would choose StatefulWidget instead of StatelessWidget for a quiz button.",
  }),
  makeLesson({
    id: "flutter-layouts",
    subjectId: "flutter-dart",
    topicId: "layouts",
    title: "Layouts: Row, Column and ListView",
    summary: "Arrange widgets horizontally, vertically, and in scrollable lists.",
    notes: [
      { heading: "Axis widgets", body: "Row places children horizontally; Column places them vertically. Use mainAxisAlignment and crossAxisAlignment to control spacing. Wrap long lists in ListView.builder so only visible items are built." },
      { heading: "Constraints", body: "Flutter layout works by constraints going down and sizes going back up. Container with padding and decoration is useful for cards, but avoid unbounded height inside a Column with Expanded children." },
    ],
    example: {
      title: "ListView.builder",
      language: "dart",
      code: "ListView.builder(\n  itemCount: subjects.length,\n  itemBuilder: (context, index) {\n    return ListTile(title: Text(subjects[index]));\n  },\n);",
    },
    exercise: "Build a Column containing a title and a ListView.builder of 5 lesson titles.",
  }),
  makeLesson({
    id: "flutter-state",
    subjectId: "flutter-dart",
    topicId: "state",
    title: "Managing State with setState",
    summary: "Update variables and trigger a UI rebuild in a StatefulWidget.",
    notes: [
      { heading: "setState pattern", body: "Inside the State class, call setState(() { variable = newValue; }) so Flutter knows to run build() again. Never mutate state directly without setState, or the screen will not update." },
      { heading: "Lifting state", body: "When two sibling widgets need the same value, move the state up to their common parent and pass callbacks down. For larger apps, use a state management solution such as Provider or Riverpod." },
    ],
    example: {
      title: "Counter example",
      language: "dart",
      code: "int count = 0;\n\nElevatedButton(\n  onPressed: () => setState(() => count++),\n  child: Text('Score: $count'),\n);",
    },
    exercise: "Describe how you would store selected quiz answers in a Flutter StatefulWidget.",
  }),
  makeLesson({
    id: "flutter-navigation",
    subjectId: "flutter-dart",
    topicId: "navigation",
    title: "Navigating Between Screens",
    summary: "Use Navigator.push and routes to move between app screens.",
    notes: [
      { heading: "Named and direct routes", body: "Navigator.of(context).push(MaterialPageRoute(builder: (_) => const LessonPage())) opens a new screen and pushes it onto a stack. Navigator.pop(context) returns to the previous screen. Named routes use Navigator.pushNamed(context, '/lessons')." },
      { heading: "Passing data", body: "Pass arguments through the destination constructor, or await the result of push() to receive data back when the user pops the screen." },
    ],
    example: {
      title: "Opening a screen",
      language: "dart",
      code: "Navigator.push(\n  context,\n  MaterialPageRoute(\n    builder: (context) => const SubjectDetailScreen(),\n  ),\n);",
    },
    exercise: "Write the code to open a QuizScreen when a button is pressed, then return to the subjects screen.",
  }),

  // ---------------- Python Programming ----------------
  makeLesson({
    id: "py-intro",
    subjectId: "python-programming",
    topicId: "intro",
    title: "Introduction to Python",
    summary: "Set up Python, run your first program, and understand indentation and comments.",
    notes: [
      { heading: "Why Python?", body: "Python is a high-level, readable language used for web applications, automation, data analysis, and artificial intelligence. Its clean syntax uses indentation instead of braces to define code blocks." },
      { heading: "Running a program", body: "Save code in a .py file and run python filename.py in the terminal, or use an interactive environment such as IDLE, VS Code, or Jupyter. Comments start with # and are ignored by Python." },
    ],
    example: {
      title: "First Python program",
      language: "python",
      code: "# My first Python program\nname = \"Student\"\nprint(\"Hello,\", name, \"! Welcome to Python.\")",
    },
    exercise: "Write a Python program that prints your name, school, and favourite subject on separate lines.",
  }),
  makeLesson({
    id: "py-variables",
    subjectId: "python-programming",
    topicId: "variables",
    title: "Variables and Data Types",
    summary: "Store integers, floats, strings, and booleans, and convert between them.",
    notes: [
      { heading: "Core data types", body: "int stores whole numbers, float stores decimals, str stores text, and bool stores True or False. Python infers the type when you assign a value; use type(variable) to check it." },
      { heading: "Conversion and input", body: "input() always returns a string, so convert with int(), float(), or str() before doing calculations. f-strings like f\"Score: {score}\" insert variables cleanly into text." },
    ],
    example: {
      title: "Example",
      language: "python",
      code: "age = int(input(\"Enter your age: \"))\naverage = 85.5\nis_passing = average >= 50\nprint(f\"Age: {age}, Passing: {is_passing}\")",
    },
    exercise: "Ask the user for two numbers and print their sum, product, and average.",
  }),
  makeLesson({
    id: "py-conditionals",
    subjectId: "python-programming",
    topicId: "conditionals",
    title: "Conditional Statements",
    summary: "Make decisions with if, elif, else, and comparison operators.",
    notes: [
      { heading: "Branching", body: "Python checks conditions in order: if, then zero or more elif, then an optional else. Comparison operators include ==, !=, >, <, >=, <=, and logical operators and, or, not." },
      { heading: "Indentation", body: "The indented block under a condition runs only when that condition is True. Use 4 spaces consistently — mixing tabs and spaces causes an IndentationError." },
    ],
    example: {
      title: "Grade classifier",
      language: "python",
      code: "mark = 78\nif mark >= 80:\n    grade = \"A\"\nelif mark >= 50:\n    grade = \"Pass\"\nelse:\n    grade = \"Needs revision\"\nprint(grade)",
    },
    exercise: "Write a program that prints \"Even\" or \"Odd\" based on a number input (hint: number % 2).",
  }),
  makeLesson({
    id: "py-loops",
    subjectId: "python-programming",
    topicId: "loops",
    title: "for and while Loops",
    summary: "Repeat tasks over ranges, lists, and conditions.",
    notes: [
      { heading: "for loops", body: "A for loop iterates over any sequence: range(5), a list, or a string. Use break to exit early and continue to skip the current iteration." },
      { heading: "while loops", body: "A while loop repeats as long as its condition is True. Make sure something inside the loop eventually makes the condition False, otherwise you create an infinite loop." },
    ],
    example: {
      title: "Sum with a loop",
      language: "python",
      code: "total = 0\nfor number in range(1, 6):\n    total += number\nprint(total)  # 15\n\ncounter = 3\nwhile counter > 0:\n    print(counter)\n    counter -= 1",
    },
    exercise: "Use a for loop to print the multiplication table of 7 from 1 to 10.",
  }),
  makeLesson({
    id: "py-functions",
    subjectId: "python-programming",
    topicId: "functions",
    title: "Functions and Reusable Code",
    summary: "Define functions with parameters, return values, and default arguments.",
    notes: [
      { heading: "Defining functions", body: "Use def name(parameters): followed by an indented body. return sends a value back to the caller; without return, a function returns None. Default parameters like def greet(name=\"Student\") make arguments optional." },
      { heading: "Why functions?", body: "Functions break large programs into small testable pieces, avoid copy-paste, and let you reuse logic such as percentage calculation across multiple quiz topics." },
    ],
    example: {
      title: "Percentage helper",
      language: "python",
      code: "def percentage(correct, total):\n    return (correct / total) * 100\n\nscore = percentage(8, 10)\nprint(f\"Your score: {score:.0f}%\")",
    },
    exercise: "Write a function called is_pass(score) that returns True for 50 or above and False otherwise.",
  }),
  makeLesson({
    id: "py-lists-tuples",
    subjectId: "python-programming",
    topicId: "lists-tuples",
    title: "Lists and Tuples",
    summary: "Store ordered collections and know when data should be mutable or fixed.",
    notes: [
      { heading: "Lists are mutable", body: "A list uses square brackets and can be changed: append(), remove(), sort(), and index assignment. Indexing starts at 0, and list[-1] returns the last item." },
      { heading: "Tuples are immutable", body: "A tuple uses parentheses and cannot be modified after creation. Use tuples for fixed records such as coordinates or constants that should not change." },
    ],
    example: {
      title: "Example",
      language: "python",
      code: "subjects = [\"Python\", \"React\", \"Physics\"]\nsubjects.append(\"Maths\")\nprint(subjects[0], subjects[-1])\n\ncoordinates = (3, 14)\nprint(coordinates[0])",
    },
    exercise: "Create a list of 5 topics, replace the second item, sort the list, and print it.",
  }),
  makeLesson({
    id: "py-dicts-sets",
    subjectId: "python-programming",
    topicId: "dicts-sets",
    title: "Dictionaries and Sets",
    summary: "Use key–value mappings and unique collections effectively.",
    notes: [
      { heading: "Dictionaries", body: "A dictionary maps keys to values: {\"name\": \"Amina\", \"score\": 90}. Access with dict[\"key\"] or dict.get(\"key\", default) to avoid KeyError. Use .items() to loop through both keys and values." },
      { heading: "Sets", body: "A set stores unique, unordered items. It is useful for removing duplicates and for mathematical operations like union (|), intersection (&), and difference (−)." },
    ],
    example: {
      title: "Example",
      language: "python",
      code: "student = {\"name\": \"Amina\", \"score\": 90}\nprint(student.get(\"score\", 0))\n\ncompleted = {\"py-intro\", \"py-loops\"}\ncompleted.add(\"py-functions\")\nprint(len(completed))",
    },
    exercise: "Create a dictionary for three subjects with their lesson counts and print each subject and count.",
  }),
  makeLesson({
    id: "py-files",
    subjectId: "python-programming",
    topicId: "files",
    title: "File Handling",
    summary: "Read from and write to text files safely with the with statement.",
    notes: [
      { heading: "Opening files", body: "Use with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file: so the file closes automatically. Modes include \"r\" (read), \"w\" (write, overwrites), and \"a\" (append)." },
      { heading: "Reading and writing", body: "file.read() returns the whole content, file.readlines() returns a list of lines, and file.write(text) writes a string. Always handle missing files with try/except FileNotFoundError." },
    ],
    example: {
      title: "Writing and reading",
      language: "python",
      code: "with open(\"revision.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Revise functions and loops\\n\")\n\nwith open(\"revision.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
    },
    exercise: "Write a program that saves five revision topics to a file and then prints them line by line.",
  }),
  makeLesson({
    id: "py-oop",
    subjectId: "python-programming",
    topicId: "oop",
    title: "Object-Oriented Programming",
    summary: "Model real-world things with classes, objects, methods, and inheritance.",
    notes: [
      { heading: "Classes and objects", body: "A class is a blueprint; an object is an instance of that class. __init__ initialises attributes when an object is created. Methods are functions defined inside the class and take self as their first parameter." },
      { heading: "Inheritance", body: "A child class can inherit attributes and methods from a parent class using class Student(Person):, then extend or override behaviour to avoid duplication." },
    ],
    example: {
      title: "Student class",
      language: "python",
      code: "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\n    def result(self):\n        return \"Pass\" if self.score >= 50 else \"Revise\"\n\nstudent = Student(\"Amina\", 78)\nprint(student.name, student.result())",
    },
    exercise: "Add a method to Student that returns the score as a percentage out of 100 and prints a message.",
  }),
  makeLesson({
    id: "py-data-analysis",
    subjectId: "python-programming",
    topicId: "data-analysis",
    title: "Introduction to Data Analysis with pandas",
    summary: "Load tabular data, inspect it, and calculate simple summaries.",
    notes: [
      { heading: "DataFrames", body: "pandas represents tables as DataFrames. Load a CSV with pd.read_csv(\"marks.csv\"), inspect the first rows with head(), and get column statistics with describe()." },
      { heading: "Cleaning and grouping", body: "Check missing values with isna().sum(), fill or drop them deliberately, and use groupby() to calculate averages per subject. Always question the source and quality of data before drawing conclusions." },
    ],
    example: {
      title: "Example",
      language: "python",
      code: "import pandas as pd\n\ndf = pd.read_csv(\"marks.csv\")\nprint(df.head())\nprint(df.groupby(\"subject\")[\"score\"].mean())",
    },
    exercise: "Explain what df.groupby(\"subject\")[\"score\"].mean() computes in plain English.",
  }),

  // ---------------- DevOps ----------------
  makeLesson({
    id: "devops-intro",
    subjectId: "devops",
    topicId: "intro",
    title: "What is DevOps?",
    summary: "Understand DevOps culture, the SDLC, and why automation matters.",
    notes: [
      { heading: "Bridging development and operations", body: "DevOps brings developers and IT operations together to deliver software faster and more reliably. It emphasises collaboration, automation, continuous feedback, and shared responsibility." },
      { heading: "The software lifecycle", body: "Plan → Code → Build → Test → Release → Deploy → Operate → Monitor. Feedback from monitoring feeds back into planning so teams improve continuously." },
    ],
    example: {
      title: "Before and after",
      language: "text",
      code: "Traditional: developers hand code to operations once a month → slow, risky releases.\nDevOps: small automated changes tested and deployed many times a day → faster feedback, easier rollback.",
    },
    exercise: "List two benefits and one challenge of adopting DevOps in a small school project team.",
  }),
  makeLesson({
    id: "devops-git",
    subjectId: "devops",
    topicId: "git",
    title: "Version Control with Git",
    summary: "Track changes, create branches, and collaborate through pull requests.",
    notes: [
      { heading: "Core commands", body: "git init starts a repository, git status shows changes, git add stages files, git commit -m \"message\" saves a snapshot, and git push uploads commits to GitHub. Add node_modules to .gitignore so dependencies are not committed." },
      { heading: "Branching", body: "A branch isolates work (git checkout -b feature/quiz). When finished, push it and open a pull request for review before merging into main. Write meaningful commit messages that explain why." },
    ],
    example: {
      title: "Typical workflow",
      language: "bash",
      code: "git status\ngit add app/quiz/page.js\ngit commit -m \"Add interactive quiz page with automatic marking\"\ngit push origin main",
    },
    exercise: "Write three meaningful commit messages for building registration, quiz, and dashboard pages.",
  }),
  makeLesson({
    id: "devops-cicd",
    subjectId: "devops",
    topicId: "cicd",
    title: "Continuous Integration and Continuous Delivery",
    summary: "Automate builds and tests so every commit is verified.",
    notes: [
      { heading: "CI", body: "Continuous Integration runs automated checks (lint, tests, build) whenever code is pushed. This catches errors early instead of discovering them right before submission." },
      { heading: "CD", body: "Continuous Delivery keeps the code ready to deploy at any time; Continuous Deployment automatically releases every passing change. A pipeline defines the steps: install → lint → test → build → deploy." },
    ],
    example: {
      title: "Pipeline steps",
      language: "text",
      code: "On push to main:\n1. npm ci\n2. npm run lint\n3. npm run build\n4. Deploy to hosting provider (only if all steps pass)",
    },
    exercise: "Draw or describe a CI pipeline for this Next.js project.",
  }),
  makeLesson({
    id: "devops-containers",
    subjectId: "devops",
    topicId: "containers",
    title: "Containers and Docker",
    summary: "Package an application with its dependencies so it runs consistently everywhere.",
    notes: [
      { heading: "Images vs containers", body: "A Docker image is a read-only template built from a Dockerfile; a container is a running instance of that image. This solves the classic 'it works on my machine' problem." },
      { heading: "Dockerfile basics", body: "Start from a base image, copy project files, install dependencies, expose a port, and define the start command. Use multi-stage builds and .dockerignore to keep images small." },
    ],
    example: {
      title: "Simple Dockerfile",
      language: "dockerfile",
      code: "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nEXPOSE 3000\nCMD [\"npm\", \"start\"]",
    },
    exercise: "Explain why COPY package*.json comes before COPY . . in the Dockerfile above.",
  }),
  makeLesson({
    id: "devops-monitoring",
    subjectId: "devops",
    topicId: "cloud",
    title: "Cloud Deployment and Monitoring",
    summary: "Deploy applications and watch logs, uptime, and performance metrics.",
    notes: [
      { heading: "Deployment basics", body: "Platforms such as Vercel, Netlify, or cloud VMs host your app and often connect directly to GitHub for automatic deployments. Environment variables keep secrets out of source code." },
      { heading: "Observability", body: "Logs record events, metrics measure numbers (response time, error rate, CPU), and alerts notify the team when something breaks. Monitoring helps you detect issues before users report them." },
    ],
    example: {
      title: "What to monitor",
      language: "text",
      code: "• Uptime: is the site reachable?\n• Error rate: how many 500 responses occurred?\n• Performance: average page load time\n• Security: failed login spikes or unusual traffic",
    },
    exercise: "Suggest three metrics worth monitoring for the Smart School platform after deployment.",
  }),

  // ---------------- Blockchain and Solidity ----------------
  makeLesson({
    id: "bch-intro",
    subjectId: "blockchain-solidity",
    topicId: "intro",
    title: "Introduction to Blockchain",
    summary: "Understand distributed ledgers, blocks, and why immutability matters.",
    notes: [
      { heading: "A shared ledger", body: "A blockchain is a ledger copied across many computers (nodes). Transactions are grouped into blocks, and each block contains the hash of the previous block, forming a chain. Changing an old block would break all following hashes." },
      { heading: "Consensus", body: "Nodes must agree on the valid history of transactions using a consensus mechanism such as Proof of Work or Proof of Stake. This removes the need for a single central authority in a public network." },
    ],
    example: {
      title: "Block structure",
      language: "text",
      code: "Block 101: [transactions, previousHash = hash(Block 100)]\nBlock 102: [transactions, previousHash = hash(Block 101)]\n\nAlter Block 100 → its hash changes → Block 101's link breaks → network rejects it.",
    },
    exercise: "Explain in three sentences why linking blocks with hashes makes tampering difficult.",
  }),
  makeLesson({
    id: "bch-crypto",
    subjectId: "blockchain-solidity",
    topicId: "crypto",
    title: "Hashing and Public-Key Cryptography",
    summary: "Learn how hashes, private keys, and digital signatures protect transactions.",
    notes: [
      { heading: "Cryptographic hashes", body: "A hash function turns any input into a fixed-length string. It is one-way and sensitive to tiny changes: changing one character completely changes the output. SHA-256 is widely used." },
      { heading: "Keys and signatures", body: "A private key must be kept secret and is used to sign transactions. A public key (or derived address) can be shared so others can verify the signature without learning the private key." },
    ],
    example: {
      title: "Analogy",
      language: "text",
      code: "Public key = a locked mailbox anyone can drop a letter into.\nPrivate key = the only key that can open and sign for that mailbox.\nNever share your private key or seed phrase with anyone.",
    },
    exercise: "Explain the difference between a hash and an encrypted message.",
  }),
  makeLesson({
    id: "bch-ethereum",
    subjectId: "blockchain-solidity",
    topicId: "ethereum",
    title: "Ethereum, Accounts and Gas",
    summary: "Understand how smart contracts run on the Ethereum Virtual Machine.",
    notes: [
      { heading: "Accounts and the EVM", body: "Ethereum has externally owned accounts (controlled by private keys) and contract accounts (controlled by code). The Ethereum Virtual Machine executes smart contract bytecode deterministically on every node." },
      { heading: "Gas", body: "Every computation costs gas, paid in ETH. Gas prevents infinite loops and spam. If gas runs out, the transaction reverts, but the fee is still paid." },
    ],
    example: {
      title: "Gas idea",
      language: "text",
      code: "Simple transfer: 21,000 gas\nStoring data on-chain: much more expensive than reading data\n→ Write only what truly needs permanent storage.",
    },
    exercise: "Why is storing large files directly on a blockchain usually a bad design choice?",
  }),
  makeLesson({
    id: "bch-solidity",
    subjectId: "blockchain-solidity",
    topicId: "solidity",
    title: "Writing Your First Solidity Contract",
    summary: "Declare state variables, functions, and mappings in Solidity.",
    notes: [
      { heading: "Contract structure", body: "A Solidity file declares a pragma version and a contract block. State variables are stored on-chain; functions define behaviour. Use public, private, view, and pure keywords intentionally to control visibility and cost." },
      { heading: "Mappings", body: "A mapping maps keys to values, like a dictionary: mapping(address => uint256) public scores; This lets you store a score for each student wallet address." },
    ],
    example: {
      title: "Simple contract",
      language: "solidity",
      code: "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract StudentScores {\n    mapping(address => uint256) public scores;\n\n    function setScore(uint256 value) public {\n        require(value <= 100, \"Score must be 0-100\");\n        scores[msg.sender] = value;\n    }\n}",
    },
    exercise: "Add a getScore() view function that returns the caller's stored score.",
  }),
  makeLesson({
    id: "bch-security",
    subjectId: "blockchain-solidity",
    topicId: "security",
    title: "Smart Contract Security and Ethics",
    summary: "Recognise reentrancy, access control mistakes, and testing practices.",
    notes: [
      { heading: "Common risks", body: "Reentrancy happens when an external call lets another contract call back before state is updated. Use checks-effects-interactions and reentrancy guards. Missing access control can let anyone call admin functions." },
      { heading: "Responsible development", body: "Test on local testnets first, use established libraries such as OpenZeppelin, get code audited before handling real value, and consider the legal and environmental impact of blockchain projects." },
    ],
    example: {
      title: "Checks-effects-interactions",
      language: "solidity",
      code: "require(balances[msg.sender] >= amount, \"Insufficient\"); // check\nbalances[msg.sender] -= amount;                            // effect\n(bool ok, ) = msg.sender.call{value: amount}(\"\");          // interaction\nrequire(ok, \"Transfer failed\");",
    },
    exercise: "Explain why updating the balance before the external call reduces reentrancy risk.",
  }),

  // ---------------- Machine Learning ----------------
  makeLesson({
    id: "ml-intro",
    subjectId: "machine-learning",
    topicId: "intro",
    title: "Introduction to Machine Learning",
    summary: "Distinguish AI and ML and understand the basic ML workflow.",
    notes: [
      { heading: "AI vs ML", body: "Artificial Intelligence is the broad goal of building systems that perform tasks requiring human-like intelligence. Machine Learning is a subset of AI where systems learn patterns from data instead of being explicitly programmed with every rule." },
      { heading: "The workflow", body: "Define the problem → collect and clean data → choose features → split into training and test sets → train a model → evaluate → improve and deploy. Good data matters as much as the algorithm." },
    ],
    example: {
      title: "Everyday example",
      language: "text",
      code: "Spam detection:\nInput: email text features (word counts, sender reputation)\nLabel: 'spam' or 'not spam'\nModel learns a decision boundary from labelled examples.",
    },
    exercise: "Give two examples of machine learning used in applications you know and name their inputs and outputs.",
  }),
  makeLesson({
    id: "ml-data",
    subjectId: "machine-learning",
    topicId: "data",
    title: "Data Preparation and Train/Test Split",
    summary: "Clean data, select features, and avoid evaluating on training data.",
    notes: [
      { heading: "Cleaning", body: "Real datasets contain missing values, duplicates, inconsistent units, and outliers. Handle them deliberately and document your choices. Scale numeric features when algorithms are distance- or gradient-based." },
      { heading: "Generalisation", body: "Split data into training (e.g. 80%) and test (20%) sets. The model learns from training data and is judged on unseen test data; evaluating only on training data hides overfitting." },
    ],
    example: {
      title: "scikit-learn split",
      language: "python",
      code: "from sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)",
    },
    exercise: "Explain what random_state=42 does and why we keep test data separate.",
  }),
  makeLesson({
    id: "ml-supervised",
    subjectId: "machine-learning",
    topicId: "supervised",
    title: "Supervised Learning: Regression and Classification",
    summary: "Predict continuous numbers or categories from labelled examples.",
    notes: [
      { heading: "Regression", body: "Regression predicts a continuous value, such as a student's exam score. Linear regression fits a line that minimises prediction error." },
      { heading: "Classification", body: "Classification predicts a category, such as 'pass' or 'fail'. Decision trees and logistic regression are common starting points. Choose a model based on the problem and evaluate it properly." },
    ],
    example: {
      title: "Example tasks",
      language: "text",
      code: "Regression: predict house price from size and location.\nClassification: predict whether an email is spam.\nBoth use labelled data (inputs + known answers).",
    },
    exercise: "Classify these as regression or classification: (a) predicting temperature tomorrow (b) detecting fraudulent transactions.",
  }),
  makeLesson({
    id: "ml-unsupervised",
    subjectId: "machine-learning",
    topicId: "unsupervised",
    title: "Unsupervised Learning and Clustering",
    summary: "Find hidden groups in data without pre-existing labels.",
    notes: [
      { heading: "Clustering", body: "Clustering groups similar items together. K-means places k cluster centres and iteratively assigns points and moves centres until assignments stabilise." },
      { heading: "Choosing k", body: "The number of clusters is often chosen using domain knowledge or the elbow method, which looks for the point where adding more clusters gives little improvement." },
    ],
    example: {
      title: "Use case",
      language: "text",
      code: "Grouping students by study habits (hours revised, quiz attempts, topics covered)\nto offer targeted revision recommendations — without knowing groups in advance.",
    },
    exercise: "Give one example where clustering would be more useful than classification and explain why.",
  }),
  makeLesson({
    id: "ml-evaluation",
    subjectId: "machine-learning",
    topicId: "evaluation",
    title: "Model Evaluation and Ethical AI",
    summary: "Interpret accuracy, precision, recall, and bias responsibly.",
    notes: [
      { heading: "Beyond accuracy", body: "Accuracy can mislead when classes are imbalanced. Precision asks: of items the model flagged, how many were correct? Recall asks: of all true items, how many did the model find? The F1 score balances both." },
      { heading: "Bias and fairness", body: "Models learn patterns from historical data, which can include unfair bias. Check performance across different groups, protect privacy, and keep humans accountable for important decisions." },
    ],
    example: {
      title: "Confusion matrix basics",
      language: "text",
      code: "True Positive (TP): correctly predicted pass\nFalse Positive (FP): predicted pass, actually fail\nFalse Negative (FN): predicted fail, actually pass\nPrecision = TP / (TP + FP)\nRecall = TP / (TP + FN)",
    },
    exercise: "Why might a model with 95% accuracy still be poor at detecting a rare disease?",
  }),
];

export function getLessonsBySubject(subjectId) {
  return lessons.filter((lesson) => lesson.subjectId === subjectId);
}

export function getLessonById(id) {
  return lessons.find((lesson) => lesson.id === id) || null;
}

export function getAdjacentLessons(lesson) {
  const subjectLessons = getLessonsBySubject(lesson.subjectId);
  const index = subjectLessons.findIndex((item) => item.id === lesson.id);
  return {
    previous: index > 0 ? subjectLessons[index - 1] : null,
    next: index >= 0 && index < subjectLessons.length - 1 ? subjectLessons[index + 1] : null,
  };
}
