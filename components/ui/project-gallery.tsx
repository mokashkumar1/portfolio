"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
}

export function ProjectGallery({ images, name, privacyNote }: { images: ProjectScreenshot[]; name: string; privacyNote?: string }) {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  if (!image) return null;

  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-2xl border bg-surface">
        <div className="flex items-center justify-between gap-3 border-b py-1 pl-4 pr-1">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink/25" /><span className="h-2 w-2 rounded-full bg-ink/15" /><span className="h-2 w-2 rounded-full bg-ink/10" />
          </div>
          <span className="truncate text-sm text-soft">{name} / {image.label}</span>
          <a href={image.src} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-soft hover:text-brand" aria-label={`View ${name}: ${image.label} full size (opens in new tab)`}>
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className={`relative aspect-[16/9] ${privacyNote ? "bg-[#f6f7fb]" : "bg-[#090c10]"}`}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 550px" className="object-contain object-top" />
        </div>
      </div>
      <figcaption className="mt-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label={`${name} screenshots`}>
          {images.map((item, index) => (
            <button type="button" key={item.src} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`min-h-11 rounded-lg border px-4 py-2 text-sm transition-colors ${selected === index ? "border-brand bg-brand/10 text-brand" : "text-soft hover:border-ink/40 hover:text-ink"}`}>
              {item.label}
            </button>
          ))}
        </div>
        {privacyNote && <p className="mt-3 text-sm leading-6 text-soft">{privacyNote}</p>}
      </figcaption>
    </figure>
  );
}
