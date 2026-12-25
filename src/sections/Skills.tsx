import { motion } from 'motion/react';
import {
  BarChart3,
  BookOpen,
  Boxes,
  Braces,
  BrainCircuit,
  Code2,
  Coffee,
  Cpu,
  Eye,
  GitBranch,
  Globe,
  Laptop,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { portfolioConfig, type SkillItem } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';

const iconMap: Record<SkillItem['iconKey'], LucideIcon> = {
  code: Code2,
  terminal: Terminal,
  coffee: Coffee,
  globe: Globe,
  palette: Palette,
  braces: Braces,
  brain: BrainCircuit,
  cpu: Cpu,
  layers: Layers,
  boxes: Boxes,
  barChart: BarChart3,
  eye: Eye,
  laptop: Laptop,
  gitBranch: GitBranch,
  notebook: BookOpen,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="relative z-10 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Capabilities & Toolkit"
          title="Technical"
          accent="Skills"
          description="An honest overview of the programming languages, AI disciplines, and engineering tools I am actively learning and applying in projects."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {portfolioConfig.skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: groupIdx * 0.08 }}
            >
              <TiltCard maxTilt={4} className="h-full rounded-[1.75rem]">
                <div className="flex h-full flex-col rounded-[1.75rem] border border-neutral-200/90 bg-[#F8F8F8] p-6 transition-colors duration-300 hover:border-[#C62828]/35 hover:bg-white sm:p-7">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 border-b border-neutral-200/80 pb-5">
                    <div>
                      <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#C62828]">
                        {group.index} / CATEGORY
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#171717]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#666666]">
                        {group.subtitle}
                      </p>
                    </div>
                    <span className="font-mono-tech rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717]">
                      {group.items.length}
                    </span>
                  </div>

                  {/* Skill Items — zero fake percentages */}
                  <div className="mt-5 grid grid-cols-1 gap-3">
                    {group.items.map((skill) => {
                      const Icon = iconMap[skill.iconKey];
                      return (
                        <div
                          key={skill.name}
                          className="group/item flex items-center gap-3.5 rounded-2xl border border-neutral-200/70 bg-white px-4 py-3 transition-all duration-200 hover:border-[#C62828]/30 hover:shadow-[0_10px_24px_-16px_rgba(198,40,40,0.28)]"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C62828] transition-colors duration-200 group-hover/item:bg-[#C62828] group-hover/item:text-white">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-[14.5px] font-semibold text-[#171717]">
                                {skill.name}
                              </span>
                              {skill.level ? (
                                <span className="rounded-full border border-[#C62828]/20 bg-[#FDF2F2] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#C62828]">
                                  {skill.level}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-xs text-[#666666]">
                              {skill.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
