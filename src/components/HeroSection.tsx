import { useEffect, useState } from 'react';
import { Download, FolderGit2, Linkedin, ShieldCheck } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { AvatarUpload } from './AvatarUpload';

const HERO_IMAGE_SRC = '/src/assets/images/soc_analyst_hero_console_1798203767221.jpg';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 68);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, roleIndex]);

  const handleScrollToLabs = () => {
    const labsEl = document.getElementById('labs');
    if (labsEl) {
      labsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="soc-grid-bg relative border-b border-slate-800/70 pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Hero Terminal Column */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#111822] shadow-2xl lg:col-span-7">
            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#0D131B] px-4 py-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#00FF66]/80" />
                <span className="ml-2 font-mono text-xs text-[#94A3B8]">
                  {PROFILE.handle} — bash
                </span>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] text-[#94A3B8]">
                session: active
              </span>
            </div>

            {/* Terminal Body */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 lg:p-8">
              <div className="space-y-6">
                {/* Mobile status indicator */}
                <div className="inline-flex lg:hidden items-center gap-2 rounded-md border border-[#00FF66]/35 bg-[#00FF66]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#00FF66]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#00FF66] animate-status-blink"
                  />
                  <span>{PROFILE.statusLabel}</span>
                </div>

                {/* Identity block with profile photo upload */}
                <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-5">
                    {/* whoami simulated command */}
                    <div className="space-y-2 font-mono text-sm">
                      <p className="text-[#94A3B8]">
                        <span className="text-[#00FF66]">{PROFILE.handle}:~$</span>{' '}
                        <span className="text-[#E2E8F0]">whoami</span>
                      </p>
                      <p className="text-sm leading-relaxed text-[#00E5FF]">
                        {PROFILE.roleLine}
                      </p>
                    </div>

                    {/* Primary Display Headline */}
                    <div className="space-y-3">
                      <h1 className="text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-[#E2E8F0] [text-wrap:balance]">
                        {PROFILE.name}
                      </h1>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-base sm:text-lg">
                        <span className="text-[#94A3B8]">$ focus --active</span>
                        <span className="text-[#00FF66] font-semibold">
                          {displayText}
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[2px] bg-[#00FF66] animate-cursor-blink"
                          />
                        </span>
                      </div>
                    </div>
                  </div>

                  <AvatarUpload />
                </div>

                <p className="max-w-2xl text-[15px] leading-relaxed text-[#94A3B8]">
                  {PROFILE.summary}
                </p>
              </div>

              {/* Three Required CTA Buttons */}
              <div className="mt-8 flex flex-wrap xl:flex-nowrap items-center gap-2.5 pt-6 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={handleScrollToLabs}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#00FF66] px-3.5 py-2 font-mono text-xs font-semibold text-[#0A0E14] transition-all hover:bg-[#33FF85] hover:shadow-[0_0_20px_-4px_rgba(0,255,102,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>[ View Write-ups / Labs ]</span>
                </button>

                {/* TODO: Ensure /public/resume.pdf contains your final resume PDF */}
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#00E5FF]/60 bg-[#00E5FF]/5 px-3.5 py-2 font-mono text-xs font-medium text-[#00E5FF] transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/15 hover:shadow-[0_0_20px_-4px_rgba(0,229,255,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>[ Download Resume.pdf ]</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-slate-600 bg-slate-800/40 px-3.5 py-2 font-mono text-xs font-medium text-[#E2E8F0] transition-all hover:border-sky-400/70 hover:bg-sky-500/10 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>[ LinkedIn Profile ]</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Network Defense Architecture Visual */}
          <div className="relative flex min-h-[280px] flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0A0E14] lg:col-span-5">
            {!imgError ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Isometric dark cybersecurity network defense topology showing shielded nodes and monitored traffic paths"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#0A0E14] via-[#111822] to-[#0A0E14] p-8 text-center">
                <ShieldCheck className="h-14 w-14 text-[#00FF66]/80" aria-hidden="true" />
                <p className="font-mono text-sm text-[#94A3B8]">
                  Blue Team Defense &amp; Telemetry Lab
                </p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/75 to-transparent px-5 pb-5 pt-14">
              <p className="font-mono text-xs text-[#00FF66]">
                Detection Engineering &amp; Alert Triage
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                Endpoints, network sensors, and threat intel correlated into repeatable playbooks.
              </p>
            </div>
          </div>
        </div>

        {/* Clean full-width capability summary row */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="bg-[#111822] px-4 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                {item.label}
              </p>
              <p className="mt-1.5 font-mono text-[12px] sm:text-[12.5px] font-medium text-[#E2E8F0] xl:whitespace-nowrap">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
