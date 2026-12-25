import { useMemo, useState } from 'react';
import { ExternalLink, FileCode2, Github } from 'lucide-react';
import { LAB_PROJECTS, type LabCategory, type LabProject } from '../data/portfolioData';
import { filterLabProjects } from '../utils/terminalEngine';

const CATEGORIES: LabCategory[] = [
  'All',
  'SIEM / Splunk',
  'Python / Automation',
  'Network / IDS',
];

const SEVERITY_STYLES: Record<LabProject['severity'], string> = {
  CRITICAL: 'text-rose-400 border-rose-500/40 bg-rose-500/10',
  HIGH: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  MEDIUM: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10',
};

interface LabsSectionProps {
  onSelectLab: (lab: LabProject) => void;
}

export function LabsSection({ onSelectLab }: LabsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<LabCategory>('All');

  const filteredLabs = useMemo(
    () => filterLabProjects(LAB_PROJECTS, selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="labs" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
              ~/labs
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
              Home Lab &amp; Detection Projects
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#94A3B8]">
              Hands-on blue team investigations formatted as incident tickets. Inspect any
              case to view the detection query, timeline, and remediation steps.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="group"
            aria-label="Filter home lab projects"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800 bg-[#111822] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] ${
                    active
                      ? 'bg-[#00FF66] text-[#0A0E14] font-semibold'
                      : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-slate-800/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2" data-testid="labs-grid">
          {filteredLabs.map((lab) => (
            <article
              key={lab.id}
              data-testid={`lab-card-${lab.ticketId}`}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#111822] panel-glow-emerald"
            >
              {/* Incident Ticket Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#0D131B] px-5 py-3 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#E2E8F0]">{lab.ticketId}</span>
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${SEVERITY_STYLES[lab.severity]}`}
                  >
                    {lab.severity}
                  </span>
                </div>
                <span className="text-[11px] text-[#94A3B8]">{lab.status}</span>
              </div>

              {/* Ticket Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold leading-snug text-[#E2E8F0]">
                  {lab.title}
                </h3>

                {/* Tools rendered as clean unboxed monospace metadata with separators */}
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#00E5FF]">
                  {lab.tools.join(' · ')}
                </p>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#94A3B8]">
                  <p>
                    <span className="font-mono text-xs font-semibold text-[#E2E8F0]">
                      Problem:{' '}
                    </span>
                    {lab.problem}
                  </p>
                  <p>
                    <span className="font-mono text-xs font-semibold text-[#E2E8F0]">
                      Solution:{' '}
                    </span>
                    {lab.solution}
                  </p>
                </div>

                {/* Action Footer */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectLab(lab)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#00FF66]/45 bg-[#00FF66]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00FF66] transition-colors hover:border-[#00FF66] hover:bg-[#00FF66]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileCode2 className="h-4 w-4" aria-hidden="true" />
                    <span>Inspect Write-up</span>
                  </button>

                  {/* TODO: Update lab githubUrl / writeupUrl values inside src/data/portfolioData.ts */}
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href={lab.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${lab.title} on GitHub`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#E2E8F0] whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={lab.writeupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read ${lab.title} write-up`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[#00E5FF] transition-colors hover:text-[#5EF0FF] whitespace-nowrap shrink-0"
                    >
                      <span>Write-up</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
