import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const photographs = [
  { src: "/assets/creative/river-boats.jpg", title: "Stillness on the river", alt: "Black and white photograph of wooden boats along a quiet riverbank" },
  { src: "/assets/creative/bus-lettering.jpg", title: "Everyday stories", alt: "Warm-toned street photograph of a decorated bus with lettering above it" },
  { src: "/assets/creative/campus-bus.jpg", title: "The journey between", alt: "Blue university bus beneath trees in soft morning light" },
  { src: "/assets/creative/river-frame.jpg", title: "A different frame", alt: "A river seen through a railing with a Roman Urdu caption" },
];

export function CreativeWork() {
  return (
    <section id="creative-work" className="border-t">
      <div className="section shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl">
            <h2 className="section-title">Behind the camera</h2>
            <p className="mt-3 leading-7 text-soft">I also shoot photos and edit video and audio. It trained me to notice pacing and small details, which helps when I design interfaces.</p>
          </div>
          <a href={portfolioData.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            @mokshkumarr on Instagram <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photographs.map((photo) => (
            <figure key={photo.src} className="min-w-0">
              <a href={photo.src} target="_blank" rel="noopener noreferrer" className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-line" aria-label={`${photo.title}, full size (opens in new tab)`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 45vw, 270px" className="object-cover" />
              </a>
              <figcaption className="mt-2 text-sm text-soft">{photo.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
