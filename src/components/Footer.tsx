import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-neutral-200 bg-[#F8F8F8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C62828] font-display text-xs font-bold text-white">
                K
              </span>
              <span className="font-display text-base font-bold tracking-[0.06em] text-[#171717]">
                {portfolioConfig.personal.fullName}
                <span className="text-[#C62828]">.</span>
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-sm text-[#666666]">
              Artificial Intelligence &amp; Data Science student at Sasurie College of
              Engineering, Vijayamangalam, Tiruppur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={portfolioConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.contact.mailtoHref}
              aria-label="Send Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 text-xs font-semibold text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#C62828] hover:text-[#C62828]"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-neutral-200/80 pt-6 text-xs text-[#666666] sm:flex-row sm:items-center">
          <p>© {year} {portfolioConfig.personal.fullName}. Built with React, Three.js &amp; Tailwind CSS.</p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#666666]">
            Tiruppur · Tamil Nadu · India
          </p>
        </div>
      </div>
    </footer>
  );
}
