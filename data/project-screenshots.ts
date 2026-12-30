import type { ProjectScreenshot } from "@/components/ui/project-gallery";

export const projectScreenshots: Record<string, ProjectScreenshot[]> = {
  smartcr: [
    { src: "/assets/projects/smartcr/landing.png", label: "Overview", alt: "SmartCR landing page introducing an attendance workflow for class representatives" },
    { src: "/assets/projects/smartcr/dashboard.png", label: "Dashboard", alt: "SmartCR dashboard with attendance summaries, recent sessions, and subject management" },
  ],
  "muet-cs-results-portal": [
    { src: "/assets/projects/muet-results/rankings-blurred.png", label: "Rankings", alt: "MUET batch ranking interface with student identifiers and academic results blurred" },
    { src: "/assets/projects/muet-results/result-blurred.png", label: "Result view", alt: "MUET individual result interface with student identifiers and grades blurred" },
    { src: "/assets/projects/muet-results/landing.png", label: "Homepage", alt: "MUET Results Portal homepage with result search and batch exploration" },
  ],
  "ai-resume-analyzer": [
    { src: "/assets/projects/resume-analyzer/home.png", label: "Upload form", alt: "AI Resume Analyzer form for a job description and resume uploads" },
  ],
};
