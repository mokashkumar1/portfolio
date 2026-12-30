import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = "Mokash Kumar | Software & Applied AI";
const description =
  "Computer Systems Engineering student at MUET building web apps and applied AI. 1st place, DITE Hackathon ’26. Open to software and AI/ML internships.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title,
  description,
  authors: [{ name: portfolioData.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: portfolioData.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f8f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1416" },
  ],
};

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
