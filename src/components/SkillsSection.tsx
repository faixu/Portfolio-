import { Activity, Code2, Shield, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof Shield> = {
  siem: Activity,
  'edr-network': Shield,
  'ir-ti': Terminal,
  'os-scripting': Code2,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00FF66]">
              ~/skills
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
              SOC Skills &amp; Toolkit Matrix
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#94A3B8]">
              Core defensive platforms, telemetry sources, threat intelligence workflows, and
              scripting languages used across alert triage and lab investigations.
            </p>
          </div>
          <p className="font-mono text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
            4 domains · 20 tools &amp; frameworks
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Shield;
            const isEmerald = group.accent === 'emerald';
            return (
              <article
                key={group.id}
                className={`rounded-xl border border-slate-800 bg-[#111822] p-6 sm:p-7 ${
                  isEmerald ? 'panel-glow-emerald' : 'panel-glow-cyan'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`font-mono text-xs font-medium ${
                        isEmerald ? 'text-[#00FF66]' : 'text-[#00E5FF]'
                      }`}
                    >
                      {group.shortLabel}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-[#E2E8F0]">
                      {group.title}
                    </h3>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                      isEmerald
                        ? 'border-[#00FF66]/25 bg-[#00FF66]/10 text-[#00FF66]'
                        : 'border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {group.description}
                </p>

                <ul className="mt-6 divide-y divide-slate-800/80 border-t border-slate-800/80">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="font-mono text-sm font-medium text-[#E2E8F0]">
                        {item.name}
                      </span>
                      <span className="text-xs text-[#94A3B8] sm:text-right">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
