import { Mail } from "lucide-react";
import { CreativeWork } from "@/components/sections/CreativeWork";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import { CopyEmail } from "@/components/ui/copy-email";
import { Navbar } from "@/components/ui/navbar";
import { portfolioData } from "@/data/portfolio";

const { education, certifications, experience, skills, researchInterests } = portfolioData;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.name,
  jobTitle: portfolioData.title,
  url: portfolioData.siteUrl,
  image: `${portfolioData.siteUrl}/assets/profile/profile.png`,
  sameAs: [portfolioData.githubUrl, portfolioData.linkedinUrl],
  affiliation: { "@type": "CollegeOrUniversity", name: "Mehran University of Engineering and Technology" },
  award: "1st place, DITE Hackathon ’26",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />

        <section id="research" className="border-t bg-surface">
          <div className="section shell">
            <h2 className="section-title">Research</h2>
            <article className="mt-8 grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-16">
              <div>
                <p className="font-heading text-7xl font-bold tracking-tight text-brand sm:text-8xl">847×</p>
                <p className="mt-3 leading-7 text-soft">Peak GPU speedup for Quick Sort, on 50,000 random elements. At 100,000 it was 10×. Bubble Sort went the other way and ran substantially worse on the GPU.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">Sorting algorithms: CPU vs. mid-range GPU</h3>
                <p className="mt-1 text-sm text-soft">Four-member research team, 2025</p>
                <p className="mt-4 leading-7">We compared Bubble, Insertion, Selection, and 3-Way Quick Sort on a CPU and an NVIDIA GTX 1650 Ti Max-Q. I contributed to the implementation, analysis, visualization, and documentation.</p>
                <dl className="mt-6 grid gap-5 border-t pt-5 sm:grid-cols-3">
                  <div><dt className="text-sm text-soft">Dataset sizes</dt><dd className="mt-1 font-semibold">50K, 75K, 100K elements</dd></div>
                  <div><dt className="text-sm text-soft">Input patterns</dt><dd className="mt-1 font-semibold">Random, sorted, reversed, duplicate-heavy</dd></div>
                  <div><dt className="text-sm text-soft">Tools</dt><dd className="mt-1 font-semibold">Java, Python, PyTorch, CUDA</dd></div>
                </dl>
              </div>
            </article>
            <div className="mt-12 grid gap-8 border-t pt-8 md:grid-cols-2 lg:gap-16">
              <article>
                <h3 className="text-xl font-bold tracking-tight">Traffic Management System</h3>
                <p className="mt-1 text-sm text-soft">Complex Engineering Problem, team project in C++, 2024</p>
                <p className="mt-3 leading-7">A toll-management system with automated toll calculation, vehicle categories, data logging, reports, and input validation. I co-authored the technical report.</p>
              </article>
              <div>
                <h3 className="text-xl font-bold tracking-tight">Research interests</h3>
                <p className="mt-3 leading-7">{researchInterests.join(", ")}.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section shell">
          <h2 className="section-title">Skills</h2>
          <dl className="mt-8 border-t">
            {skills.map((group) => (
              <div key={group.category} className="grid gap-1 border-b py-4 sm:grid-cols-[15rem_1fr] sm:gap-8">
                <dt className="font-heading font-semibold">{group.category}</dt>
                <dd className="leading-7 text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="border-t bg-surface">
          <div className="section shell grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="section-title">Education</h2>
              <h3 className="mt-8 text-xl font-bold tracking-tight">{education.degree}</h3>
              <p className="mt-2 leading-7">{education.institution}</p>
              <p className="mt-1 text-soft">{education.duration}</p>
              <p className="mt-4 font-semibold">CGPA {education.cgpa}</p>
              <h4 className="mt-6 text-sm text-soft">Relevant coursework</h4>
              <p className="mt-1 leading-7">{education.coursework.join(", ")}</p>
            </div>
            <div>
              <h2 className="section-title">Certifications</h2>
              <ul className="mt-8 border-t">
                {certifications.map((item) => (
                  <li key={item.title} className="border-b py-3.5">
                    <p className="font-semibold leading-6">{item.title}</p>
                    {item.issuer && <p className="mt-0.5 text-sm text-soft">{item.issuer}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" className="section shell">
          <h2 className="section-title">Activities and leadership</h2>
          <ul className="mt-8 border-t">
            {experience.map((entry) => (
              <li key={entry.role} className="grid gap-1 border-b py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <p className="text-sm leading-7 text-soft">{entry.duration}</p>
                <div>
                  <h3 className="text-lg font-semibold">{entry.role}</h3>
                  <p className="text-soft">{entry.company}</p>
                  {entry.description && <p className="mt-2 leading-7">{entry.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <CreativeWork />

        <section id="contact" className="bg-[#141414] text-white dark:border-t dark:bg-surface [&_:focus-visible]:outline-gold">
          <div className="shell py-16 sm:py-20">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">Hiring an intern for software or AI/ML?</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">I’d like to hear about the team and the problem. Email is the quickest way to reach me.</p>
            <p className="mt-6 break-words font-heading text-xl font-semibold sm:text-2xl">{portfolioData.email}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-white" href={`mailto:${portfolioData.email}`}><Mail aria-hidden="true" className="h-4 w-4" /> Email me</a>
              <CopyEmail email={portfolioData.email} />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-sm text-white/80">
              <p>© {new Date().getFullYear()} {portfolioData.name}, {portfolioData.location}</p>
              <div className="flex gap-6">
                <a className="inline-flex min-h-11 items-center gap-2 hover:text-white" href={portfolioData.linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
                <a className="inline-flex min-h-11 items-center gap-2 hover:text-white" href={portfolioData.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" /> GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
