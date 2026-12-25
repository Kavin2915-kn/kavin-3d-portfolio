import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = portfolioConfig.navLinks.map((l) => l.id);

export function Navbar() {
  const activeId = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-neutral-200/80 bg-white/85 shadow-[0_12px_36px_-22px_rgba(23,23,23,0.18)] backdrop-blur-xl'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex items-center gap-2.5 focus-visible:rounded-lg"
          aria-label="Kavin Portfolio Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#C62828] font-display text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(198,40,40,0.65)] transition-transform duration-300 group-hover:scale-105">
            K
            <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#171717]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-[0.06em] text-[#171717]">
              {portfolioConfig.personal.brandMark}
              <span className="text-[#C62828]">.</span>
            </span>
            <span className="font-mono-tech mt-0.5 text-[10px] font-medium tracking-[0.16em] text-[#666666]">
              {portfolioConfig.personal.brandSub}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {portfolioConfig.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C62828]'
                    : 'text-[#666666] hover:text-[#171717]'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#C62828]/20 bg-[#FDF2F2]"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={portfolioConfig.resume.localPdfPath}
            download={portfolioConfig.resume.downloadFilename}
            className="hidden rounded-full border border-[#C62828] bg-[#C62828] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(198,40,40,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8E1B1B] sm:inline-flex"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#171717] transition-colors hover:border-[#C62828]/40 hover:text-[#C62828] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-neutral-200 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {portfolioConfig.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FDF2F2] text-[#C62828]'
                        : 'text-[#171717] hover:bg-[#F8F8F8] hover:text-[#C62828]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C62828]" />
                    ) : null}
                  </a>
                );
              })}
              <a
                href={portfolioConfig.resume.localPdfPath}
                download={portfolioConfig.resume.downloadFilename}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#C62828] px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#8E1B1B] sm:hidden"
              >
                Download Resume
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
