"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { portfolioData } from "@/data/portfolio";

const links = [
  ["Work", "/#projects"],
  ["Research", "/#research"],
  ["Skills", "/#skills"],
  ["Education", "/#education"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    // Rotating or widening past the breakpoint hides the menu, so release the scroll lock too.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => desktop.matches && setIsOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand">
        Skip to content
      </a>
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-4">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchor scrolls to top on the home page */}
        <a href="/#top" className="whitespace-nowrap font-heading text-lg font-bold tracking-tight">Mokash Kumar</a>
        <div className="flex items-center gap-1">
          <div className="hidden items-center lg:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="px-3 py-3 text-sm font-medium text-soft transition-colors hover:text-ink">{label}</a>
            ))}
            <a href={portfolioData.aiDesktopUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-3 text-sm font-medium text-brand hover:underline" aria-label="AI Desktop (opens in new tab)">
              AI Desktop <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
          <ThemeToggle />
          <a className="button-primary ml-1 !px-4" href={portfolioData.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Résumé (PDF, opens in new tab)">
            <FileText aria-hidden="true" className="hidden h-4 w-4 sm:block" /> Résumé
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="ml-1 grid h-11 w-11 place-items-center rounded-lg lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-paper lg:hidden">
          <div className="shell flex flex-col py-4">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setIsOpen(false)} className="border-b py-4 font-heading text-xl font-semibold">{label}</a>
            ))}
            <a href={portfolioData.aiDesktopUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="flex items-center gap-2 py-4 font-heading text-xl font-semibold text-brand">
              AI Desktop <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
