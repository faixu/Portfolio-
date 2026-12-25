import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Shield,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../utils/clipboard';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <footer id="contact" className="bg-[#0A0E14] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-800 bg-[#111822] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#00FF66]">
                ~/contact
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
                Establish Connection
              </h2>
              <p className="text-[15px] leading-relaxed text-[#94A3B8]">
                Open to SOC Analyst L1/L2 roles, blue team internships, and detection
                engineering collaborations. Reach out directly through any endpoint below.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#00FF66] px-4 py-2 font-mono text-xs font-semibold text-[#0A0E14] transition-colors hover:bg-[#33FF85] whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
                {/* TODO: Replace /public/resume.pdf with your final resume PDF */}
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#00E5FF]/55 bg-[#00E5FF]/10 px-4 py-2 font-mono text-xs font-medium text-[#00E5FF] transition-colors hover:border-[#00E5FF] hover:bg-[#00E5FF]/20 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* SSH / CLI Styled Contact Endpoints */}
            <div className="space-y-3 font-mono text-xs sm:text-sm lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0A0E14] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-[#E2E8F0] transition-colors hover:text-[#00FF66]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#00FF66]" aria-hidden="true" />
                  <span className="truncate">
                    <span className="text-[#94A3B8]">$ mail -s &quot;SOC Role&quot; </span>
                    <span className="text-[#00FF66]">{PROFILE.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded border border-slate-700 bg-[#111822] px-2.5 py-1 text-[11px] text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00FF66]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0A0E14] px-4 py-3.5 text-[#E2E8F0] transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                  <span className="truncate">
                    <span className="text-[#94A3B8]">$ open </span>
                    linkedin.com/in/faisal-hassan-501910176
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0A0E14] px-4 py-3.5 text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0 text-[#00FF66]" aria-hidden="true" />
                  <span className="truncate">
                    <span className="text-[#94A3B8]">$ git clone </span>
                    github.com/faixu
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
              </a>

              {/* TODO: Replace tryHackMeUrl / hackTheBoxUrl in src/data/portfolioData.ts with your real profile links */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.tryHackMeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0A0E14] px-4 py-3 text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-[#00FF66]" aria-hidden="true" />
                    <span className="truncate">TryHackMe Profile</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.hackTheBoxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0A0E14] px-4 py-3 text-[#E2E8F0] transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                    <span className="truncate">HackTheBox Profile</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center font-mono text-xs text-[#94A3B8] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built for Blue Team &amp; SOC Ops.</p>
          <p>flust786@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
