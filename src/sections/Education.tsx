import { motion } from 'motion/react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="relative z-10 border-t border-neutral-200/70 bg-[#F8F8F8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Academic Background"
          title="Education"
          accent="Timeline"
          description="My formal academic journey in engineering and foundational sciences across Tiruppur, Tamil Nadu."
        />

        <div className="relative mt-12 max-w-4xl">
          {/* Vertical architectural rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-[2px] bg-gradient-to-b from-[#C62828] via-[#C62828]/40 to-neutral-200 sm:left-[27px]"
          />

          <div className="space-y-6">
            {portfolioConfig.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[10px] flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-[18px] ${
                    edu.current
                      ? 'border-[#C62828] bg-[#C62828] shadow-[0_0_0_6px_rgba(198,40,40,0.14)]'
                      : 'border-[#C62828]/60 bg-white'
                  }`}
                >
                  {edu.current ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C62828]" />
                  )}
                </span>

                <div
                  className={`rounded-[1.75rem] border p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7 ${
                    edu.current
                      ? 'glass-panel-red border-[#C62828]/25'
                      : 'border-neutral-200/90 bg-white shadow-[0_14px_34px_-24px_rgba(23,23,23,0.14)] hover:border-[#C62828]/30'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C62828]">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#171717] sm:text-xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#171717]/80">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold ${
                        edu.current
                          ? 'bg-[#C62828] text-white'
                          : 'border border-neutral-200 bg-[#F8F8F8] text-[#171717]'
                      }`}
                    >
                      <Calendar className="h-3 w-3" />
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200/70 pt-4 text-xs font-medium text-[#666666]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C62828]" />
                      {edu.location}
                    </span>
                    <span className="font-mono-tech rounded-full border border-neutral-200 bg-white/90 px-2.5 py-0.5 text-[11px] text-[#171717]">
                      {edu.meta}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
