/**
 * Reusable section header with mono eyebrow badge and fluid Space Grotesk display heading.
 * Supports an optional className prop so flex-aligned headers can override default bottom margin.
 */
interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = 'mb-10',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-glass-strong)] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--teal)] uppercase shadow-[inset_0_1px_0_0_var(--specular)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--apricot)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="heading-3d section-display-title text-[var(--text)]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
