import { motion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono-tech inline-flex items-center justify-center rounded-full border border-[#C62828]/25 bg-[#FDF2F2] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#C62828]">
          {index}
        </span>
        <span className="h-[1px] w-7 bg-[#C62828]/45" aria-hidden="true" />
        <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#666666]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}{' '}
        {accent ? (
          <span className="text-[#C62828]">{accent}</span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#666666] sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
