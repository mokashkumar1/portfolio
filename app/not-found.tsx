import Link from "next/link";
import { Navbar } from "@/components/ui/navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="shell py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">This page doesn’t exist.</h1>
        <p className="mt-4 text-lg text-soft">The link may be old. My current work is all on the home page.</p>
        <Link href="/#projects" className="button-primary mt-8">See my work</Link>
      </main>
    </>
  );
}
