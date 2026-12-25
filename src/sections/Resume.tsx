import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';

export function Resume() {
  const [pdfExists, setPdfExists] = useState<boolean>(
    portfolioConfig.resume.isAvailable
  );

  // Verify the PDF actually exists in public/files/resume.pdf
  useEffect(() => {
    let active = true;
    fetch(portfolioConfig.resume.localPdfPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get('content-type') || '';
        setPdfExists(res.ok && (ct.includes('pdf') || !ct.includes('text/html')));
      })
      .catch(() => {
        if (active) setPdfExists(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="resume"
      className="relative z-10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2.25rem] border border-[#C62828]/20 bg-gradient-to-br from-[#171717] via-[#1C1C1C] to-[#2A1111] p-7 text-white shadow-[0_32px_70px_-30px_rgba(198,40,40,0.42)] sm:p-10 lg:p-14"
        >
          {/* Ambient crimson radial light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#C62828]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#E53935]/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="[&_h2]:text-white [&_p]:text-neutral-300 [&_span:last-child]:text-neutral-300">
                <SectionHeader
                  index="06"
                  eyebrow="Curriculum Vitae"
                  title="Download My"
                  accent="Resume"
                  description="Get a concise, recruiter-ready PDF copy of my education, technical skills, projects, certifications, and hackathon participations."
                />
              </div>

              {pdfExists ? (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={portfolioConfig.resume.localPdfPath}
                    download={portfolioConfig.resume.downloadFilename}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C62828] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(229,57,53,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E53935]"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>

                  <a
                    href={portfolioConfig.resume.localPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/15"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Resume
                  </a>

                  <a
                    href={portfolioConfig.resume.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    Google Drive
                  </a>
                </div>
              ) : (
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#E53935]/40 bg-[#C62828]/15 p-4 text-sm text-neutral-200">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E53935]" />
                  <div>
                    <p className="font-semibold text-white">
                      Resume PDF Placeholder
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                      Upload your actual PDF to{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">
                        public/files/resume.pdf
                      </code>{' '}
                      to enable direct viewing and downloading.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Minimalist Document Card */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C62828] text-white">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {portfolioConfig.resume.lastSourceLabel}
                      </p>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-neutral-300">
                        {pdfExists ? 'PDF Ready' : 'Awaiting Upload'}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] text-neutral-200">
                    1 PAGE
                  </span>
                </div>

                {/* Abstract clean page structure lines */}
                <div className="mt-5 space-y-3" aria-hidden="true">
                  <div className="h-3 w-2/3 rounded-full bg-white/80" />
                  <div className="h-2 w-1/2 rounded-full bg-[#E53935]/75" />
                  <div className="pt-2 space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-white/20" />
                    <div className="h-1.5 w-11/12 rounded-full bg-white/15" />
                    <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
                  </div>
                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <div className="h-8 rounded-xl bg-white/10" />
                    <div className="h-8 rounded-xl bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
