import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { RetrievalPreview } from "@/components/sections/RetrievalPreview";
import { Github } from "@/components/ui/brand-icons";
import { caseStudies } from "@/data/case-studies";
import { portfolioData, type Project } from "@/data/portfolio";

function ProjectLinks({ project }: { project: Project }) {
  const live = project.demoUrl ?? project.releaseUrl;
  return (
    <div className="flex flex-wrap gap-x-5">
      {live && (
        <a className="text-link" href={live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: ${project.demoUrl ? "live demo" : "download"} (opens in new tab)`}>
          {project.demoUrl ? "Live demo" : "Download"} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      )}
      {project.githubUrl && (
        <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: source code (opens in new tab)`}>
          <Github className="h-4 w-4" /> Code
        </a>
      )}
      {caseStudies[project.slug] && (
        <Link className="text-link" href={`/projects/${project.slug}`} aria-label={`${project.title}: case study`}>
          Case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export function Projects() {
  const { award, projects, smallerProjects } = portfolioData;
  return (
    <section id="projects" className="section shell">
      <h2 className="section-title">Selected work</h2>

      <article className="mt-8 grid overflow-hidden rounded-2xl bg-gold text-[#141414] [&_:focus-visible]:outline-[#141414] lg:grid-cols-2">
        <div className="p-6 sm:p-10">
          <p className="inline-flex items-center gap-2 rounded-md bg-[#141414] px-3 py-1.5 text-sm font-bold text-gold">
            <Trophy aria-hidden="true" className="h-4 w-4" /> {award.result}
          </p>
          <h3 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{award.title}</h3>
          <p className="mt-2 text-sm text-[#141414]/80">{award.context}</p>
          <p className="mt-5 leading-7">{award.summary}</p>
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-6 marker:text-[#141414]">
            {award.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#141414]/80" href={award.demoUrl} target="_blank" rel="noopener noreferrer">
            Try ShifaAI <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="mt-4 text-sm text-[#141414]/80">{award.note}</p>
        </div>
        <div className="relative min-h-60 overflow-hidden sm:min-h-96">
          <Image src={award.image.src} alt={award.image.alt} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover object-left-top lg:!left-0 lg:!top-10 lg:!h-[calc(100%-2.5rem)] lg:rounded-tl-xl" />
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface">
            <div className="border-b">
              {project.image ? (
                <div className="relative aspect-[16/9]">
                  <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 768px) 125vw, 750px" className="object-cover object-left-top" />
                </div>
              ) : (
                <RetrievalPreview compact />
              )}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
                <span className="shrink-0 text-sm font-medium text-brand">{[project.status, project.createdAt].filter(Boolean).join(", ")}</span>
              </div>
              {project.role && <p className="mt-1 text-sm text-soft">{project.role}</p>}
              <p className="mt-3 leading-7">{project.summary}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-6 text-soft marker:text-brand">
                {project.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="mb-3 mt-4 text-sm leading-6 text-soft"><span className="font-semibold text-ink">Built with</span> {project.tech.join(", ")}</p>
              <div className="mt-auto border-t pt-2"><ProjectLinks project={project} /></div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-14 text-2xl font-bold tracking-tight">Also built</h3>
      <ul className="mt-4 border-t">
        {smallerProjects.map((project) => (
          <li key={project.slug} className="grid gap-x-8 gap-y-2 border-b py-5 md:grid-cols-[15rem_1fr_auto] md:items-start">
            <div>
              <h4 className="font-heading text-lg font-semibold leading-6">{project.title}</h4>
              <p className="mt-1 text-sm text-soft">{[project.status, project.createdAt].filter(Boolean).join(", ")}</p>
            </div>
            <div>
              <p className="leading-7">{project.summary}</p>
              <p className="mt-1 text-sm text-soft">{project.tech.join(", ")}</p>
            </div>
            <div className="md:-mt-2"><ProjectLinks project={project} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
