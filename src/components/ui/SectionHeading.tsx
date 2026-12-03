interface SectionHeadingProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
