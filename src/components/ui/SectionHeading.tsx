interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-glass-strong)] px-3 py-1 text-xs font-bold tracking-wide text-[var(--teal)]">
        <span className="h-2 w-2 rounded-full bg-[var(--apricot)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="heading-3d text-3xl leading-[1.08] text-[var(--text)] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
