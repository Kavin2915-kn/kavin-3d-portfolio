import { lazy, Suspense, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useIsMobile, useReducedMotionSafe } from '../hooks/useMediaPreferences';
import { usePointerParallax } from '../hooks/usePointerParallax';

const HeroNeuralOrb = lazy(() => import('../three/HeroNeuralOrb'));

function OrbFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="animate-orbit-slow relative h-[320px] w-[320px] rounded-full border border-[#C62828]/25 sm:h-[420px] sm:w-[420px]">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#C62828]" />
        <span className="absolute -bottom-1 right-12 h-2 w-2 rounded-full bg-[#E53935]" />
      </div>
      <div className="animate-orbit-reverse absolute h-[260px] w-[260px] rounded-full border border-dashed border-[#171717]/15 sm:h-[340px] sm:w-[340px]" />
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotionSafe();
  const isMobile = useIsMobile();
  const pointer = usePointerParallax(reduced || isMobile);
  const stageRef = useRef<HTMLDivElement>(null);

  const localX = useMotionValue(0.5);
  const localY = useMotionValue(0.5);
  const springX = useSpring(localX, { stiffness: 120, damping: 18 });
  const springY = useSpring(localY, { stiffness: 120, damping: 18 });

  const portraitRotateY = useTransform(springX, [0, 1], [-8, 8]);
  const portraitRotateX = useTransform(springY, [0, 1], [6, -6]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    localX.set((e.clientX - rect.left) / rect.width);
    localY.set((e.clientY - rect.top) / rect.height);
  };

  const handleStageLeave = () => {
    localX.set(0.5);
    localY.set(0.5);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center overflow-hidden bg-white pt-[92px] pb-16 lg:pt-[104px] lg:pb-20"
    >
      {/* Subtle top-right crimson atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,40,40,0.09)_0%,rgba(229,57,53,0.03)_42%,transparent_72%)] blur-2xl"
      />
      {/* Architectural hairline grid fading out */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_68%_42%,black_15%,transparent_72%)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Content Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#C62828]/20 bg-[#FDF2F2]/90 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E53935] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C62828]" />
            </span>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C62828]">
              {portfolioConfig.personal.greeting}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.45rem] font-bold leading-[1.03] tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            AI &amp; DATA
            <br />
            SCIENCE <span className="text-[#C62828]">STUDENT</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-base font-medium text-[#171717]/85 sm:text-lg"
          >
            {portfolioConfig.personal.secondaryHeading}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#666666] sm:text-base"
          >
            {portfolioConfig.personal.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex w-full flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#C62828] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-14px_rgba(198,40,40,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8E1B1B]"
            >
              Explore My Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={portfolioConfig.resume.localPdfPath}
              download={portfolioConfig.resume.downloadFilename}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#171717] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#C62828]/25 bg-[#FDF2F2]/70 px-5 py-3.5 text-sm font-semibold text-[#C62828] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C62828] hover:bg-[#FDF2F2]"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Row & Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-4 border-t border-neutral-200/80 pt-6"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kavin GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={portfolioConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kavin LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
              <a
                href={portfolioConfig.contact.mailtoHref}
                aria-label="Email Kavin"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>

            <span className="hidden h-5 w-[1px] bg-neutral-200 sm:inline-block" aria-hidden="true" />

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666]">
              <MapPin className="h-3.5 w-3.5 text-[#C62828]" />
              <span>{portfolioConfig.personal.shortLocation}</span>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Floating Portrait Column */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <motion.div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1200 relative mx-auto flex aspect-[1/1.02] w-full max-w-[440px] items-center justify-center sm:max-w-[500px] lg:max-w-[560px]"
          >
            {/* Interactive 3D Three.js Neural Orb Canvas Behind Portrait */}
            <div className="pointer-events-none absolute -inset-4 z-0 sm:-inset-8">
              {reduced ? (
                <OrbFallback />
              ) : (
                <ErrorBoundary fallback={<OrbFallback />}>
                  <Suspense fallback={<OrbFallback />}>
                    <HeroNeuralOrb
                      pointerX={pointer.x}
                      pointerY={pointer.y}
                      compact={isMobile}
                    />
                  </Suspense>
                </ErrorBoundary>
              )}
            </div>

            {/* Subtle soft crimson depth backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[66%] w-[66%] rounded-full bg-[radial-gradient(circle,rgba(229,57,53,0.18)_0%,rgba(198,40,40,0.08)_46%,transparent_75%)] blur-2xl"
            />

            {/* 3D Tilting Portrait Frame */}
            <motion.div
              style={
                reduced
                  ? undefined
                  : {
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative z-10 flex h-[78%] w-[78%] items-end justify-center will-change-transform sm:h-[79%] sm:w-[79%]"
            >
              {/* Asymmetric architectural frosted glass backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-2 inset-y-4 overflow-hidden rounded-[2.6rem] rounded-tr-[5.5rem] rounded-bl-[5.5rem] border border-[#C62828]/20 bg-gradient-to-b from-white/75 via-[#FDF2F2]/55 to-white/85 shadow-[0_32px_70px_-24px_rgba(198,40,40,0.28),0_18px_40px_-20px_rgba(23,23,23,0.16)] backdrop-blur-md"
                style={{ transform: 'translateZ(-18px)' }}
              >
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#C62828]/10 blur-2xl" />
                <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#171717]/6 blur-xl" />
                {/* Subtle circular red ring inside glass frame */}
                <div className="absolute top-1/2 left-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C62828]/18" />
              </div>

              {/* Real Kavin Photograph — crisp transparent cutout, unaltered face */}
              <div
                className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-[2.4rem] rounded-tr-[5.2rem] rounded-bl-[5.2rem] px-2 pt-3"
                style={{ transform: 'translateZ(16px)' }}
              >
                <img
                  src={portfolioConfig.personal.portraitPath}
                  alt={portfolioConfig.personal.portraitAlt}
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(23,23,23,0.22)]"
                  loading="eager"
                  fetchPriority="high"
                  draggable={false}
                />
              </div>

              {/* Floating glass depth chip — Top Left */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.48, duration: 0.55 }}
                style={{ transform: 'translateZ(42px)' }}
                className="glass-panel absolute top-6 -left-3 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex sm:-left-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C62828]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#C62828]">
                    Focus
                  </p>
                  <p className="font-display text-xs font-bold text-[#171717]">
                    AI &amp; Deep Learning
                  </p>
                </div>
              </motion.div>

              {/* Floating glass depth chip — Bottom Right */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.56, duration: 0.55 }}
                style={{ transform: 'translateZ(44px)' }}
                className="glass-panel absolute right-0 -bottom-2 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-right-5 sm:bottom-5"
              >
                <span className="h-2 w-2 rounded-full bg-[#C62828]" />
                <div className="leading-tight">
                  <p className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#666666]">
                    Goal
                  </p>
                  <p className="font-display text-xs font-bold text-[#171717]">
                    {portfolioConfig.personal.careerGoal}
                  </p>
                </div>
              </motion.div>

              {/* Corner precision registration crosshairs */}
              <span
                aria-hidden="true"
                className="font-mono-tech pointer-events-none absolute -top-2 right-5 hidden text-[10px] text-[#C62828]/60 sm:block"
                style={{ transform: 'translateZ(26px)' }}
              >
                + 01 / PORTRAIT
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#666666] transition-colors hover:text-[#C62828] md:flex"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
          Scroll
        </span>
        <span className="h-7 w-[1px] bg-gradient-to-b from-[#C62828] to-transparent" />
      </motion.button>
    </section>
  );
}
