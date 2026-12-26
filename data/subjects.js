// Central subject catalogue.
// To add a new subject later, add one object here and matching lessons in
// data/lessons.js. The subjects page, subject detail page, dashboard, and
// filters automatically pick it up.

export const SUBJECT_CATEGORIES = {
  general: "General and Academic Subjects",
  technology: "Programming and Technology Subjects",
};

export const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    category: "general",
    code: "MATH",
    icon: "Calculator",
    color: "bg-blue-100 text-blue-900",
    description:
      "Build problem-solving skills in algebra, geometry, trigonometry, functions, and statistics for national examinations.",
    objectives: [
      "Solve algebraic equations and inequalities confidently",
      "Apply geometric and trigonometric reasoning to problems",
      "Interpret functions, graphs, and statistical data",
      "Present clear, step-by-step mathematical solutions",
    ],
    topics: [
      { id: "algebra", title: "Algebra", subtopics: ["Expressions", "Equations", "Inequalities"] },
      { id: "functions", title: "Functions and Graphs", subtopics: ["Linear functions", "Quadratic functions", "Graphs"] },
      { id: "geometry", title: "Geometry", subtopics: ["Angles", "Triangles", "Circles", "Area and volume"] },
      { id: "trigonometry", title: "Trigonometry", subtopics: ["Sine and cosine", "Trigonometric ratios", "Identities"] },
      { id: "statistics", title: "Statistics and Probability", subtopics: ["Mean and median", "Charts", "Probability"] },
    ],
    resources: [
      { title: "Khan Academy: Mathematics", url: "https://www.khanacademy.org/math" },
      { title: "Maths Is Fun", url: "https://www.mathsisfun.com/" },
    ],
  },
  {
    id: "english",
    name: "English",
    category: "general",
    code: "ENG",
    icon: "Languages",
    color: "bg-indigo-100 text-indigo-900",
    description:
      "Improve reading comprehension, grammar, writing, and speaking skills for academic and examination success.",
    objectives: [
      "Understand and analyse written and spoken texts",
      "Use grammar and vocabulary accurately",
      "Write clear essays, letters, and reports",
      "Summarise information and express ideas confidently",
    ],
    topics: [
      { id: "grammar", title: "Grammar", subtopics: ["Tenses", "Parts of speech", "Sentence structure"] },
      { id: "comprehension", title: "Reading Comprehension", subtopics: ["Main ideas", "Inference", "Vocabulary in context"] },
      { id: "writing", title: "Writing Skills", subtopics: ["Essays", "Formal letters", "Reports and summaries"] },
      { id: "literature", title: "Literature", subtopics: ["Poetry", "Prose", "Drama"] },
      { id: "speaking", title: "Speaking and Listening", subtopics: ["Discussions", "Presentations", "Note-taking"] },
    ],
    resources: [
      { title: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      { title: "Purdue OWL Writing Resources", url: "https://owl.purdue.edu/" },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    category: "general",
    code: "PHY",
    icon: "Atom",
    color: "bg-sky-100 text-sky-900",
    description:
      "Explore motion, forces, energy, electricity, waves, and modern physics with clear explanations and worked examples.",
    objectives: [
      "Describe and calculate motion, forces, and energy",
      "Explain electrical circuits and magnetism",
      "Analyse waves, optics, and thermal physics",
      "Apply formulas and units accurately in calculations",
    ],
    topics: [
      { id: "mechanics", title: "Mechanics", subtopics: ["Motion", "Forces", "Newton's laws", "Momentum"] },
      { id: "energy", title: "Work, Energy and Power", subtopics: ["Kinetic energy", "Potential energy", "Efficiency"] },
      { id: "electricity", title: "Electricity and Magnetism", subtopics: ["Current and voltage", "Resistance", "Circuits"] },
      { id: "waves", title: "Waves and Optics", subtopics: ["Wave properties", "Sound", "Light and lenses"] },
      { id: "thermal", title: "Thermal Physics", subtopics: ["Heat transfer", "Temperature", "Specific heat capacity"] },
    ],
    resources: [
      { title: "Physics Classroom", url: "https://www.physicsclassroom.com/" },
      { title: "OpenStax Physics", url: "https://openstax.org/subjects/physics" },
    ],
  },
  {
    id: "religious-education",
    name: "Religious Education",
    category: "general",
    code: "RE",
    icon: "HeartHandshake",
    color: "bg-emerald-100 text-emerald-900",
    description:
      "Study moral values, world religions, sacred texts, and ethical decision-making with respect and critical reflection.",
    objectives: [
      "Explain core beliefs and practices of major religions",
      "Discuss moral and ethical issues respectfully",
      "Interpret key teachings and examples",
      "Connect values to everyday community life",
    ],
    topics: [
      { id: "values", title: "Moral and Ethical Values", subtopics: ["Honesty", "Respect", "Responsibility"] },
      { id: "world-religions", title: "World Religions", subtopics: ["Christianity", "Islam", "Other traditions"] },
      { id: "scriptures", title: "Sacred Texts", subtopics: ["Structure", "Key teachings", "Interpretation"] },
      { id: "community", title: "Religion and Community", subtopics: ["Worship", "Festivals", "Service"] },
    ],
    resources: [
      { title: "BBC Bitesize: Religious Education", url: "https://www.bbc.co.uk/bitesize/subjects/zh3rkqt" },
    ],
  },
  {
    id: "react-development",
    name: "React Development",
    category: "technology",
    code: "REACT",
    icon: "Code2",
    color: "bg-cyan-100 text-cyan-900",
    description:
      "Learn modern React with functional components, JSX, props, state, hooks, forms, lists, and API integration.",
    objectives: [
      "Build reusable functional components with JSX and props",
      "Manage interactive UI with useState and useEffect",
      "Handle events, forms, lists, and conditional rendering",
      "Connect React interfaces to APIs and navigation",
    ],
    topics: [
      { id: "intro", title: "Introduction to React", subtopics: ["What is React", "Setting up a project", "Component thinking"] },
      { id: "components", title: "Components", subtopics: ["Functional components", "Composition", "Reusability"] },
      { id: "jsx", title: "JSX", subtopics: ["Syntax rules", "className", "JavaScript expressions"] },
      { id: "props", title: "Props", subtopics: ["Passing props", "Children", "Prop validation"] },
      { id: "state", title: "State", subtopics: ["useState", "Updating state", "State vs props"] },
      { id: "hooks", title: "React Hooks", subtopics: ["useState", "useEffect", "Custom hooks"] },
      { id: "forms", title: "Forms and Events", subtopics: ["Controlled inputs", "onChange", "onSubmit"] },
      { id: "conditional", title: "Conditional Rendering", subtopics: ["Ternary operator", "&& operator", "Loading states"] },
      { id: "lists", title: "Lists and Keys", subtopics: ["map()", "Unique keys", "Rendering collections"] },
      { id: "api", title: "API Integration", subtopics: ["fetch()", "Loading and errors", "useEffect for data"] },
      { id: "navigation", title: "React Router and Navigation", subtopics: ["Routes", "Links", "Dynamic parameters"] },
    ],
    resources: [
      { title: "Official React Documentation", url: "https://react.dev/learn" },
      { title: "Next.js Documentation", url: "https://nextjs.org/docs" },
    ],
  },
  {
    id: "flutter-dart",
    name: "Flutter and Dart",
    category: "technology",
    code: "FLT",
    icon: "Smartphone",
    color: "bg-teal-100 text-teal-900",
    description:
      "Create cross-platform mobile apps using Dart, Flutter widgets, layouts, state management, and navigation.",
    objectives: [
      "Write basic Dart programs with variables and functions",
      "Compose Flutter UIs using widgets and layouts",
      "Manage state and handle user input",
      "Navigate between screens and structure an app",
    ],
    topics: [
      { id: "dart-basics", title: "Dart Basics", subtopics: ["Variables", "Data types", "Functions"] },
      { id: "widgets", title: "Flutter Widgets", subtopics: ["StatelessWidget", "StatefulWidget", "MaterialApp"] },
      { id: "layouts", title: "Layouts", subtopics: ["Row and Column", "Container", "ListView"] },
      { id: "state", title: "State Management", subtopics: ["setState", "State lifting", "Provider basics"] },
      { id: "navigation", title: "Navigation", subtopics: ["Navigator", "Routes", "Passing data"] },
    ],
    resources: [
      { title: "Flutter Documentation", url: "https://docs.flutter.dev/" },
      { title: "Dart Language Tour", url: "https://dart.dev/language" },
    ],
  },
  {
    id: "python-programming",
    name: "Python Programming",
    category: "technology",
    code: "PY",
    icon: "Terminal",
    color: "bg-yellow-100 text-yellow-900",
    description:
      "Master Python from fundamentals to object-oriented programming and an introduction to data analysis.",
    objectives: [
      "Write clean Python programs using variables, conditions, and loops",
      "Reuse code with functions and modules",
      "Work with lists, tuples, dictionaries, sets, and files",
      "Apply classes and basic data analysis techniques",
    ],
    topics: [
      { id: "intro", title: "Introduction to Python", subtopics: ["History", "Installation", "First program"] },
      { id: "variables", title: "Variables and Data Types", subtopics: ["Numbers", "Strings", "Booleans"] },
      { id: "conditionals", title: "Conditional Statements", subtopics: ["if", "elif", "else"] },
      { id: "loops", title: "Loops", subtopics: ["for loop", "while loop", "break and continue"] },
      { id: "functions", title: "Functions", subtopics: ["Parameters", "Return values", "Scope"] },
      { id: "lists-tuples", title: "Lists and Tuples", subtopics: ["Indexing", "Slicing", "Methods"] },
      { id: "dicts-sets", title: "Dictionaries and Sets", subtopics: ["Key-value pairs", "Set operations"] },
      { id: "files", title: "File Handling", subtopics: ["open()", "Reading", "Writing"] },
      { id: "oop", title: "Object-Oriented Programming", subtopics: ["Classes", "Objects", "Inheritance"] },
      { id: "data-analysis", title: "Introduction to Data Analysis", subtopics: ["pandas", "Cleaning data", "Simple plots"] },
    ],
    resources: [
      { title: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "W3Schools Python", url: "https://www.w3schools.com/python/" },
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    category: "technology",
    code: "DOPS",
    icon: "Server",
    color: "bg-orange-100 text-orange-900",
    description:
      "Understand version control, CI/CD, containers, cloud fundamentals, and monitoring for modern software delivery.",
    objectives: [
      "Explain the software development lifecycle and DevOps culture",
      "Use Git for version control and collaboration",
      "Describe CI/CD pipelines and automation",
      "Understand containers, cloud deployment, and monitoring",
    ],
    topics: [
      { id: "intro", title: "Introduction to DevOps", subtopics: ["Culture", "SDLC", "Collaboration"] },
      { id: "git", title: "Version Control with Git", subtopics: ["Commits", "Branches", "Pull requests"] },
      { id: "cicd", title: "CI/CD Pipelines", subtopics: ["Build", "Test", "Deploy"] },
      { id: "containers", title: "Containers and Docker", subtopics: ["Images", "Containers", "Compose"] },
      { id: "cloud", title: "Cloud and Monitoring", subtopics: ["Deployment", "Logs", "Metrics"] },
    ],
    resources: [
      { title: "Atlassian DevOps Guide", url: "https://www.atlassian.com/devops" },
      { title: "Docker Get Started", url: "https://docs.docker.com/get-started/" },
    ],
  },
  {
    id: "blockchain-solidity",
    name: "Blockchain and Solidity",
    category: "technology",
    code: "BCH",
    icon: "Blocks",
    color: "bg-purple-100 text-purple-900",
    description:
      "Learn blockchain concepts, decentralised ledgers, smart contracts, and Solidity programming fundamentals.",
    objectives: [
      "Explain how blocks, hashes, and consensus work",
      "Describe wallets, transactions, and smart contracts",
      "Write simple Solidity contracts",
      "Recognise security considerations in smart contracts",
    ],
    topics: [
      { id: "intro", title: "Introduction to Blockchain", subtopics: ["Ledgers", "Blocks", "Decentralisation"] },
      { id: "crypto", title: "Cryptography Basics", subtopics: ["Hashing", "Public/private keys", "Digital signatures"] },
      { id: "ethereum", title: "Ethereum and Smart Contracts", subtopics: ["Accounts", "Gas", "EVM"] },
      { id: "solidity", title: "Solidity Programming", subtopics: ["Data types", "Functions", "Mappings"] },
      { id: "security", title: "Security and Ethics", subtopics: ["Common vulnerabilities", "Testing", "Responsible use"] },
    ],
    resources: [
      { title: "Solidity Documentation", url: "https://docs.soliditylang.org/" },
      { title: "Ethereum.org Developer Docs", url: "https://ethereum.org/en/developers/docs/" },
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "technology",
    code: "ML",
    icon: "BrainCircuit",
    color: "bg-rose-100 text-rose-900",
    description:
      "Discover supervised and unsupervised learning, data preparation, model evaluation, and responsible AI practices.",
    objectives: [
      "Distinguish supervised, unsupervised, and reinforcement learning",
      "Prepare and split datasets for training and testing",
      "Explain regression, classification, and clustering",
      "Evaluate model accuracy and discuss bias",
    ],
    topics: [
      { id: "intro", title: "Introduction to Machine Learning", subtopics: ["AI vs ML", "Applications", "Workflow"] },
      { id: "data", title: "Data and Features", subtopics: ["Cleaning", "Features", "Train/test split"] },
      { id: "supervised", title: "Supervised Learning", subtopics: ["Regression", "Classification", "Decision trees"] },
      { id: "unsupervised", title: "Unsupervised Learning", subtopics: ["Clustering", "K-means", "Dimensionality"] },
      { id: "evaluation", title: "Evaluation and Ethics", subtopics: ["Accuracy", "Precision and recall", "Bias"] },
    ],
    resources: [
      { title: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
      { title: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html" },
    ],
  },
];

export function getSubjectById(id) {
  return subjects.find((subject) => subject.id === id) || null;
}

export function getTotalTopics() {
  return subjects.reduce((total, subject) => total + subject.topics.length, 0);
}
