import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Cpu, GraduationCap, Target } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useReducedMotionSafe } from '../hooks/useMediaPreferences';

const FocusCoreCanvas = lazy(() => import('../three/FocusCoreCanvas'));

const icons = [GraduationCap, Cpu, Target];

function CoreFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="animate-orbit-slow flex h-36 w-36 items-center justify-center rounded-full border-2 border-dashed border-[#C62828]/35">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#C62828]/10 text-[#C62828]">
          <Compass className="h-9 w-9" />
        </div>
      </div>
    </div>
  );
}

export function About() {
  const reduced = useReducedMotionSafe();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="relative z-10 border-t border-neutral-200/70 bg-[#F8F8F8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left narrative column */}
          <div className="lg:col-span-7">
            <SectionHeader
              index="01"
              eyebrow="Profile & Vision"
              title="About"
              accent="Me"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-base leading-[1.8] text-[#171717]/90 sm:text-[1.08rem]"
            >
              {portfolioConfig.about.lead}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 text-[15px] leading-[1.8] text-[#666666] sm:text-base"
            >
              {portfolioConfig.about.objective}
            </motion.p>

            {/* Three factual highlight cards */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {portfolioConfig.about.highlights.map((item, idx) => {
                const Icon = icons[idx] ?? Target;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, delay: 0.12 + idx * 0.08 }}
                    className="group rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C62828]/35"
                  >
                    <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C62828] transition-colors group-hover:bg-[#C62828] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                      {item.label}
                    </p>
                    <h3 className="mt-1 font-display text-[15px] font-bold text-[#171717]">
                      {item.value}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right sculptural 3D focus card */}
          <div className="lg:col-span-5">
            <motion.div
              ref={containerRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7 }}
              className="glass-panel-red relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C62828]">
                  Career Trajectory
                </span>
                <span className="rounded-full border border-[#C62828]/20 bg-white/80 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#171717]">
                  3D CORE
                </span>
              </div>

              <div className="relative my-4 h-[250px] w-full sm:h-[280px]">
                {reduced || !inView ? (
                  <CoreFallback />
                ) : (
                  <ErrorBoundary fallback={<CoreFallback />}>
                    <Suspense fallback={<CoreFallback />}>
                      <FocusCoreCanvas />
                    </Suspense>
                  </ErrorBoundary>
                )}
              </div>

              <div className="rounded-2xl border border-neutral-200/80 bg-white/90 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                      Target Role
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#171717]">
                      {portfolioConfig.personal.careerGoal}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#C62828] px-3 py-1 text-[11px] font-semibold text-white">
                    {portfolioConfig.personal.availabilityLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#666666]">
                  Focused on strengthening core foundations in Machine Learning,
                  Deep Learning, Computer Vision, and full-stack implementation
                  through practical academic and hackathon projects.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
