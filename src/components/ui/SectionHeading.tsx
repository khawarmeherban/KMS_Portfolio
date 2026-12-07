import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-[#4D8DFF] uppercase ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#8B5CF6]">{index}</span>
        <span className="h-px w-7 bg-gradient-to-r from-[#4D8DFF] to-transparent" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#929BAC] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
