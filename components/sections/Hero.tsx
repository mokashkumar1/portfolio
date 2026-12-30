import Image from "next/image";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const facts = [
  ["Hackathon", "1st of 150+ teams, DITE ’26"],
  ["Degree", "B.E. Computer Systems, MUET"],
  ["CGPA", portfolioData.education.cgpa],
  ["Graduating", "December 2028"],
] as const;

export function Hero() {
  return (
    <section id="top" className="border-b">
      <div className="shell grid gap-6 py-8 sm:py-16 lg:grid-cols-[1fr_19rem] lg:items-center lg:gap-16 lg:py-12">
        <div>
          <p className="flex items-center gap-2.5 font-semibold text-brand">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gold" />
            Open to software and AI/ML internships
          </p>
          <h1 className="mt-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            Software and applied AI for problems close to home.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-soft">
            I’m Mokash Kumar, a Computer Systems Engineering student in Hyderabad, Pakistan. I build tools for the people around me: patients with unreadable prescriptions, class representatives taking attendance, students checking their rank.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="button-primary" href="#projects">See my work <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>
            <a className="button-secondary" href={portfolioData.resumeUrl} target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" className="h-4 w-4" /> Résumé (PDF)</a>
            <a className="button-secondary" href={`mailto:${portfolioData.email}`}><Mail aria-hidden="true" className="h-4 w-4" /> Email me</a>
          </div>
        </div>
        <Image src="/assets/profile/profile.png" alt="Portrait of Mokash Kumar" width={608} height={608} preload sizes="(max-width: 1024px) 176px, 304px" className="order-first aspect-square w-24 rounded-2xl object-cover sm:w-44 lg:order-none lg:w-full" />
      </div>
      <div className="shell">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t py-7 lg:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-soft">{label}</dt>
            <dd className="mt-1 font-heading font-semibold sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
