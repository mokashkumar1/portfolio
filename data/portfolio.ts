export interface Project {
  slug: string;
  title: string;
  role?: string;
  /** One sentence a recruiter can read in a card. */
  summary: string;
  highlights: string[];
  tech: string[];
  status: string;
  githubUrl?: string;
  demoUrl?: string;
  releaseUrl?: string;
  /** Year the project started. */
  createdAt?: string;
  image?: { src: string; alt: string };
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description?: string;
}

/** Hackathon winner, shown on its own above the other work. */
const award = {
  title: "ShifaAI",
  result: "1st place, DITE Hackathon ’26",
  context: "Team LOOP, among 150+ competing teams. Denning University, Hyderabad, October 2026.",
  summary:
    "Handwritten prescriptions are hard to read and easy to get wrong. ShifaAI turns a photo of one into clear medication guidance, then helps the patient find suitable care nearby.",
  highlights: [
    "Reads handwritten prescriptions and explains each medicine and its timing",
    "Voice instructions in Urdu, Sindhi, and English",
    "Compares hospitals by capacity, specialty, and estimated travel time",
  ],
  note: "Hackathon prototype. Not a substitute for medical advice.",
  demoUrl: "https://shifa-ai-pk.vercel.app/",
  image: {
    src: "/assets/projects/shifaai/card.png",
    alt: "ShifaAI home page with prescription scanning and a care availability summary",
  },
};

const projects: Project[] = [
  {
    slug: "smartcr",
    createdAt: "Jun 2026",
    title: "SmartCR",
    role: "Full-stack developer",
    summary:
      "Attendance management for class representatives: import a roster, mark only who is absent, and see who is falling below the threshold.",
    highlights: [
      "Supabase row-level security keeps each user’s data separate",
      "Tests cover attendance logic, thresholds, parsing, and duplicates",
    ],
    tech: ["React", "JavaScript", "Zustand", "Supabase", "PostgreSQL", "Vite"],
    status: "Live",
    githubUrl: "https://github.com/mokashkumar1/SmartCR",
    demoUrl: "https://smartcr.vercel.app/",
    image: { src: "/assets/projects/smartcr/card.png", alt: "SmartCR landing page showing an attendance summary" },
  },
  {
    slug: "muet-cs-results-portal",
    createdAt: "May 2026",
    title: "MUET Results Portal",
    role: "Founder and full-stack developer",
    summary:
      "The university portal needed campus Wi-Fi and showed no rankings. This one gives students GPA lookup, semester history, and batch rank from anywhere.",
    highlights: [
      "Dense ranking and CSV compilation split into testable modules",
      "Validation for grade boundaries, invalid GPAs, and duplicate records",
    ],
    tech: ["JavaScript", "Node.js", "Vercel Functions", "CSV", "Zod"],
    status: "Live",
    githubUrl: "https://github.com/mokashkumar1/muet-results-portal-opensource",
    demoUrl: "https://muetresults.vercel.app/",
    image: {
      src: "/assets/projects/muet-results/rankings-blurred.png",
      alt: "MUET batch rankings page with student details blurred for privacy",
    },
  },
  {
    slug: "ai-course-revision-assistant",
    createdAt: "Oct 2026",
    title: "AI Course Revision Assistant",
    summary:
      "Ask a question in English, Hindi, or Roman Urdu and get an answer from 36 recorded lectures, linked to the lecture it came from.",
    highlights: [
      "Combines keyword and semantic search over 1,400+ passages",
      "The server checks every citation, so made-up sources are rejected",
    ],
    tech: ["Python", "FastAPI", "Qdrant", "SentenceTransformers", "SQLite BM25", "Groq"],
    status: "Open source",
    githubUrl: "https://github.com/mokashkumar1/ai-engineering-course-revision",
  },
  {
    slug: "ai-resume-analyzer",
    createdAt: "Aug 2026",
    title: "AI Resume Analyzer",
    summary:
      "Compares PDF or Word resumes with a job posting and shows matching skills, gaps, experience checks, and a fit verdict.",
    highlights: [
      "Pydantic holds the model’s output to a strict JSON schema",
      "Grew from a terminal prototype into a deployed Flask app",
    ],
    tech: ["Python", "Flask", "Pydantic", "Groq API", "pypdf", "python-docx", "Render"],
    status: "Live",
    githubUrl: "https://github.com/mokashkumar1/resume-analyzer",
    demoUrl: "https://ai-resume-analyzer-y4ns.onrender.com/",
    image: { src: "/assets/projects/resume-analyzer/home.png", alt: "AI Resume Analyzer form for a job description and resume uploads" },
  },
];

const smallerProjects: Project[] = [
  {
    slug: "ai-desktop",
    createdAt: "Aug 2026",
    title: "AI-Powered Interactive Portfolio",
    summary:
      "A desktop-style version of this site where you can ask about my skills and projects. Replies are grounded in structured profile data.",
    highlights: [],
    tech: ["Python", "FastAPI", "LLM API", "Vercel"],
    status: "Live",
    githubUrl: "https://github.com/mokashkumar1/Ai-Portfolio",
    demoUrl: "https://mokash-ai.vercel.app/",
    image: { src: "/assets/projects/ai-desktop/desktop.png", alt: "Desktop-style portfolio with an AI assistant panel" },
  },
  {
    slug: "snapstitch",
    createdAt: "Aug 2026",
    title: "SnapStitch",
    summary:
      "A Windows tray utility that collects code screenshots and stitches them into one image, with global hotkeys and SHA‑256 deduplication.",
    highlights: [],
    tech: ["Python", "PyQt6", "Pillow", "Win32 API", "PyInstaller"],
    status: "Windows app",
    githubUrl: "https://github.com/mokashkumar1/SnapStitch",
    releaseUrl: "https://github.com/mokashkumar1/SnapStitch/releases/latest",
  },
  {
    slug: "rickshaw-fare-predictor",
    createdAt: "Dec 2025",
    title: "Rickshaw Fare Predictor",
    summary: "Linear regression written from scratch with gradient descent on fares I collected myself, with a simple fare calculator.",
    highlights: [],
    tech: ["Python", "NumPy", "Pandas", "scikit-learn"],
    status: "Live",
    githubUrl: "https://github.com/mokashkumar1/rickshaw-fare-predictor",
    demoUrl: "https://rickshaw-fare-predictor.vercel.app/",
    image: { src: "/assets/projects/rickshaw-fare-prediction/calculator.png", alt: "Rickshaw fare calculator with a distance field" },
  },
];

const experience: Experience[] = [
  {
    role: "Volunteer, WEAVE Public Showcase",
    company: "HerSpace, Jamshoro",
    duration: "Jul 2026",
    description: "Supported organization and participant coordination.",
  },
  {
    role: "Volunteer, International Conference on Innovations in ICT (IICT ’26)",
    company: "MUET, Jamshoro",
    duration: "Jan 2026",
    description: "Assisted with sessions and workshops, including a hands-on CI/CD workshop.",
  },
  {
    role: "Volunteer, PEFAA Soft Skills Training Program",
    company: "Professional Education Foundation, MUET",
    duration: "Mar 2025",
    description: "Event management and participant engagement.",
  },
  {
    role: "Head Director of Videography",
    company: "Hult Prize MUET SZAB",
    duration: "Jan – Mar 2025",
    description: "Directed event coverage and promotional content.",
  },
  {
    role: "Content Creator",
    company: "D3 Digital Dream Dynamo",
    duration: "Oct 2024 – Jan 2025",
  },
  {
    role: "Video & Audio Editor",
    company: "MUET FM 92.6, Jamshoro",
    duration: "Aug 2024 – Jan 2025",
    description: "Recorded and edited student radio segments.",
  },
];

export const portfolioData = {
  name: "Mokash Kumar",
  title: "Computer Systems Engineering Student",
  location: "Hyderabad, Sindh, Pakistan",
  email: "mokshkumar38@gmail.com",
  siteUrl: "https://mokashkumar.vercel.app",
  linkedinUrl: "https://linkedin.com/in/mokashkumar",
  githubUrl: "https://github.com/mokashkumar1",
  instagramUrl: "https://www.instagram.com/mokshkumarr",
  resumeUrl: "/assets/resume/Mokash_Kumar_CV.pdf",
  aiDesktopUrl: "https://mokash-ai.vercel.app/",
  award,
  projects,
  smallerProjects,
  experience,
  education: {
    degree: "B.E. Computer Systems Engineering",
    institution: "Mehran University of Engineering and Technology (MUET), Jamshoro",
    duration: "Aug 2024 – Dec 2028",
    cgpa: "3.35 / 4.00",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Architecture & Assembly",
      "Digital Logic & Design",
      "Discrete Structures",
    ],
  },
  certifications: [
    { title: "Supervised Machine Learning: Regression and Classification", issuer: "DeepLearning.AI / Stanford University" },
    { title: "Google Data Analytics Professional Certificate", issuer: "Google" },
    { title: "Foundations: Data, Data, Everywhere", issuer: "Google" },
    { title: "Ask Questions to Make Data-Driven Decisions" },
    { title: "Introduction to Artificial Intelligence" },
    { title: "Tier 2 Swag Kit Recipient", issuer: "AI Seekho Season 6" },
  ] as { title: string; issuer?: string }[],
  researchInterests: [
    "Machine learning",
    "Applied AI",
    "Algorithm analysis",
    "Parallel and GPU computing",
    "Natural language processing",
    "Data-driven systems",
  ],
  skills: [
    { category: "Programming", items: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL", "x86 Assembly (basics)"] },
    { category: "AI, ML and data", items: ["PyTorch", "scikit-learn", "Pandas", "NumPy", "NLP", "RAG", "Qdrant", "Prompt engineering", "Structured outputs", "Pydantic"] },
    { category: "Web and backend", items: ["React", "Next.js", "FastAPI", "Flask", "Node.js", "REST APIs", "Supabase", "PostgreSQL", "Tailwind CSS"] },
    { category: "Algorithms and systems", items: ["Data structures & algorithms", "Performance benchmarking", "Parallel computing", "CUDA (basics)"] },
    { category: "Tools", items: ["Git", "GitHub", "Linux/Bash", "Vite", "Vercel", "Render", "PyQt6", "Win32 API", "PyInstaller", "uv"] },
  ],
};
