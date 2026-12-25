import { motion } from 'motion/react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Server,
} from 'lucide-react';
import { portfolioConfig, type ProjectLink } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';

function LinkIcon({ type }: { type: ProjectLink['type'] }) {
  if (type === 'github') return <Github className="h-4 w-4" />;
  if (type === 'backend') return <Server className="h-4 w-4" />;
  return <ExternalLink className="h-4 w-4" />;
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 border-t border-neutral-200/70 bg-[#F8F8F8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          accent="Projects"
          description="Practical projects spanning deep learning computer vision research and clean web engineering — presented accurately with current development status."
        />

        <div className="mt-12 space-y-10">
          {portfolioConfig.projects.map((project, idx) => {
            const isOngoing = project.status === 'Ongoing Development';
            const reverse = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={3} className="rounded-[2rem]">
                  <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white shadow-[0_24px_60px_-32px_rgba(23,23,23,0.18)] lg:grid-cols-12">
                    {/* Media Column */}
                    <div
                      className={`relative overflow-hidden bg-[#F8F8F8] lg:col-span-5 ${
                        reverse ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="aspect-[16/10] h-full w-full overflow-hidden lg:aspect-auto">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>

                      {/* Project index badge */}
                      <span className="font-mono-tech absolute top-4 left-4 rounded-full border border-neutral-200/80 bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#171717] backdrop-blur-md">
                        PROJECT {project.index}
                      </span>

                      {/* Status chip */}
                      <span
                        className={`absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                          isOngoing
                            ? 'border border-[#C62828]/25 bg-[#FDF2F2]/95 text-[#C62828]'
                            : 'border border-neutral-200 bg-white/95 text-[#171717]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOngoing
                              ? 'animate-pulse bg-[#E53935]'
                              : 'bg-[#171717]'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                        reverse ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C62828]">
                          {project.shortTag}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#171717] sm:text-[1.75rem]">
                          {project.name}
                        </h3>
                        <p className="mt-3.5 text-[15px] leading-relaxed text-[#666666]">
                          {project.summary}
                        </p>

                        {/* Transparent ongoing development disclaimer */}
                        {project.statusNote ? (
                          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#C62828]/20 bg-[#FDF2F2]/70 px-4 py-3 text-xs leading-relaxed text-[#8E1B1B]">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]" />
                            <span>{project.statusNote}</span>
                          </div>
                        ) : null}

                        {/* Key Features */}
                        <div className="mt-6">
                          <p className="font-mono-tech mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                            Key Capabilities &amp; Scope
                          </p>
                          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-[13.5px] text-[#171717]/85"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Tags */}
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-neutral-200 bg-[#F8F8F8] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#171717]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Working Links */}
                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-neutral-200/80 pt-6">
                        {project.links.map((link) => {
                          const isPrimary = link.type === 'live';
                          return (
                            <a
                              key={link.url + link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                                isPrimary
                                  ? 'bg-[#C62828] text-white shadow-[0_12px_26px_-12px_rgba(198,40,40,0.65)] hover:bg-[#8E1B1B]'
                                  : 'border border-neutral-300 bg-white text-[#171717] hover:border-[#C62828] hover:text-[#C62828]'
                              }`}
                            >
                              <LinkIcon type={link.type} />
                              {link.label}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
