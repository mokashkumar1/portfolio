import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RetrievalPreview } from "@/components/sections/RetrievalPreview";
import { Github } from "@/components/ui/brand-icons";
import { Navbar } from "@/components/ui/navbar";
import { ProjectGallery } from "@/components/ui/project-gallery";
import { caseStudies } from "@/data/case-studies";
import { portfolioData } from "@/data/portfolio";
import { projectScreenshots } from "@/data/project-screenshots";

type Props = { params: Promise<{ slug: string }> };

const studies = portfolioData.projects.filter((project) => caseStudies[project.slug]);

export const dynamicParams = false;

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = studies.find((item) => item.slug === slug);
  if (!project) notFound();
  const title = `${project.title} case study | ${portfolioData.name}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title, description: project.summary, url: `/projects/${slug}`, type: "article", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = studies.findIndex((item) => item.slug === slug);
  const project = studies[index];
  if (!project) notFound();
  const next = studies[(index + 1) % studies.length];
  const screenshots = projectScreenshots[slug];

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href="/#projects" className="text-link"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> All work</Link>
        <article>
          <header className="mt-6 border-b pb-10">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-soft">{project.summary}</p>
            <dl className="mt-6 grid gap-4 sm:flex sm:flex-wrap sm:gap-x-10">
              {project.role && <div><dt className="text-sm text-soft">Role</dt><dd className="mt-1 font-semibold">{project.role}</dd></div>}
              {project.createdAt && <div><dt className="text-sm text-soft">Year</dt><dd className="mt-1 font-semibold">{project.createdAt}</dd></div>}
              <div><dt className="text-sm text-soft">Built with</dt><dd className="mt-1 font-semibold">{project.tech.join(", ")}</dd></div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.demoUrl && <a className="button-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>}
              {project.githubUrl && <a className="button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" /> Source code</a>}
            </div>
          </header>
          <div className="mt-10">
            {screenshots && <ProjectGallery images={screenshots} name={project.title} privacyNote={slug === "muet-cs-results-portal" ? "Student identifiers and results are blurred for privacy." : undefined} />}
            {slug === "ai-course-revision-assistant" && <RetrievalPreview />}
          </div>
          <div className="prose-case space-y-10 py-12">
            {caseStudies[slug].map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
          </div>
        </article>
        <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-4 border-t py-8">
          <span><span className="block text-sm text-soft">Next case study</span><span className="mt-1 block font-heading text-2xl font-bold underline-offset-4 group-hover:underline">{next.title}</span></span>
          <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0 text-brand" />
        </Link>
      </main>
    </>
  );
}
