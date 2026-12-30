const steps = [
  ["36 lectures", "30+ hours of code-mixed transcripts"],
  ["Two searches", "BM25 keywords and Qdrant embeddings"],
  ["Cited answer", "Groq, with sources checked on the server"],
] as const;

/** How a question becomes a cited answer. `compact` fits the project card's image slot. */
export function RetrievalPreview({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={compact ? "flex aspect-[16/9] flex-col justify-center gap-2 bg-brand/10 p-4 sm:gap-3 sm:p-7" : "grid gap-3 sm:grid-cols-3"}>
      {steps.map(([title, detail], index) => (
        <li key={title} className="flex items-baseline gap-3 rounded-lg border bg-surface px-4 py-2.5 sm:py-3.5">
          <span aria-hidden="true" className="font-heading font-bold text-brand">{index + 1}</span>
          <span>
            <span className="block font-heading font-semibold">{title}</span>
            <span className="block text-sm text-soft">{detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
