import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export function CertsSection() {
  return (
    <section id="certs" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00FF66]">
              ~/certs
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
              Certifications &amp; Training
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#94A3B8]">
              Industry credentials and hands-on SOC simulation paths reinforcing blue team
              investigation skills.
            </p>
          </div>
          <p className="font-mono text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
            5 credentials &amp; tracks
          </p>
        </div>

        {/* Badge-style responsive grid strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CERTIFICATIONS.map((cert) => {
            const isEmerald = cert.accent === 'emerald';
            return (
              <a
                key={cert.id}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111822] p-5 ${
                  isEmerald ? 'panel-glow-emerald' : 'panel-glow-cyan'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                        isEmerald
                          ? 'border-[#00FF66]/30 bg-[#00FF66]/10 text-[#00FF66]'
                          : 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]'
                      }`}
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-[#E2E8F0]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-mono text-sm font-semibold leading-snug text-[#E2E8F0]">
                    {cert.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#00E5FF]">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                    {cert.focus}
                  </p>
                </div>

                <p
                  className={`mt-4 pt-3 border-t border-slate-800/80 font-mono text-[11px] font-medium ${
                    isEmerald ? 'text-[#00FF66]' : 'text-[#00E5FF]'
                  }`}
                >
                  {cert.status}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
