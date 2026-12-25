import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  ExternalLink,
  Eye,
  FolderOpen,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import { portfolioConfig, type CertificateItem } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { CertificateModal } from '../components/CertificateModal';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="relative z-10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="04"
            eyebrow="Verified Credentials"
            title="Certifications &"
            accent="Achievements"
            description="Course certifications listed on my resume alongside 24-hour hackathon participations. Click any card to inspect details or open the Google Drive folder."
          />

          <motion.a
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            href={portfolioConfig.certificatesFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C62828] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(198,40,40,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8E1B1B]"
          >
            <FolderOpen className="h-4 w-4" />
            Open Certificate Drive Folder
            <ExternalLink className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        {/* Certificate Cards Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioConfig.certifications.map((cert, idx) => {
            const href = cert.localFile || cert.url || portfolioConfig.certificatesFolderUrl;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <TiltCard maxTilt={4} className="h-full rounded-[1.75rem]">
                  <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-neutral-200/90 bg-white shadow-[0_18px_42px_-26px_rgba(23,23,23,0.16)] transition-colors hover:border-[#C62828]/40">
                    {/* Stylized Credential Thumbnail */}
                    <div className="bg-architectural-grid relative flex h-44 flex-col justify-between border-b border-neutral-200/70 bg-gradient-to-br from-[#F8F8F8] via-white to-[#FDF2F2] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech rounded-full border border-[#C62828]/20 bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C62828]">
                          {cert.category}
                        </span>
                        <ShieldCheck className="h-4 w-4 text-[#C62828]" />
                      </div>

                      <div className="flex items-end justify-between">
                        <div className="flex h-14 min-w-14 items-center justify-center rounded-2xl border border-[#C62828]/20 bg-white px-3 shadow-[0_10px_24px_-14px_rgba(198,40,40,0.4)]">
                          <span className="font-display text-xl font-bold tracking-tight text-[#C62828]">
                            {cert.monogram}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#666666]">
                          Verified via Drive
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C62828]">
                          {cert.issuer}
                        </p>
                        <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-[#171717]">
                          {cert.title}
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {cert.topics.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-neutral-200 bg-[#F8F8F8] px-2.5 py-0.5 text-[11px] font-medium text-[#666666]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {cert.completionDate ? (
                          <p className="mt-4 font-mono-tech text-[11px] text-[#666666]">
                            Issued: {cert.completionDate}
                          </p>
                        ) : null}
                      </div>

                      <div className="mt-6 flex items-center gap-2 border-t border-neutral-200/80 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#C62828] hover:text-[#C62828]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C62828] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8E1B1B]"
                        >
                          View Certificate
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Helpful Drive permission note */}
        <p className="mt-4 flex items-center gap-2 text-xs text-[#666666]">
          <Award className="h-3.5 w-3.5 shrink-0 text-[#C62828]" />
          <span>
            Certificate files are hosted in Google Drive. Ensure folder sharing is set
            to &ldquo;Anyone with the link can view&rdquo; for public recruiter access.
          </span>
        </p>

        {/* Hackathon Achievements Sub-panel (from uploaded resume PDF) */}
        <div className="mt-14 rounded-[2rem] border border-neutral-200/80 bg-[#F8F8F8] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C62828]">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  Hackathon Participation
                </h3>
                <p className="text-xs text-[#666666]">
                  Collaborative rapid prototyping sprints with Team THE CODEX
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C62828]/20 bg-white px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#C62828]">
              <Users className="h-3.5 w-3.5" />
              Team THE CODEX
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {portfolioConfig.achievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-neutral-200/80 bg-white p-5 transition-colors hover:border-[#C62828]/35"
              >
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C62828]">
                  {item.format}
                </span>
                <h4 className="mt-1.5 font-display text-[15px] font-bold leading-snug text-[#171717]">
                  {item.institution}
                </h4>
                <p className="mt-2 text-xs text-[#666666]">
                  {item.event} · {item.team}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        folderUrl={portfolioConfig.certificatesFolderUrl}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
