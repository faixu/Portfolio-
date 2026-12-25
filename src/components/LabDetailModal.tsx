import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Github, ShieldAlert, X } from 'lucide-react';
import type { LabProject } from '../data/portfolioData';
import { copyTextToClipboard } from '../utils/clipboard';

interface LabDetailModalProps {
  lab: LabProject | null;
  onClose: () => void;
}

export function LabDetailModal({ lab, onClose }: LabDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [lab?.id]);

  useEffect(() => {
    if (!lab) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lab, onClose]);

  if (!lab) return null;

  const handleCopyCode = async () => {
    const ok = await copyTextToClipboard(lab.artifactCode);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0E14]/85 p-4 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lab-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#00FF66]/35 bg-[#111822] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0D131B] px-5 py-4 sm:px-6">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <ShieldAlert className="h-4 w-4 text-[#00FF66]" aria-hidden="true" />
              <span className="font-semibold text-[#00FF66]">{lab.ticketId}</span>
              <span className="text-slate-600">·</span>
              <span className="text-[#00E5FF]">{lab.severity}</span>
              <span className="text-slate-600">·</span>
              <span className="text-[#94A3B8]">{lab.category}</span>
            </div>
            <h3
              id="lab-modal-title"
              className="text-lg font-bold text-[#E2E8F0] sm:text-xl"
            >
              {lab.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close incident write-up dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-[#111822] text-[#94A3B8] transition-colors hover:border-[#00FF66]/50 hover:text-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
          <div className="space-y-3 text-sm leading-relaxed text-[#94A3B8]">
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
            <p>
              <span className="font-mono text-xs font-semibold text-[#00FF66]">
                Outcome:{' '}
              </span>
              {lab.outcome}
            </p>
          </div>

          {/* MITRE ATT&CK Techniques */}
          <div className="border-t border-slate-800/80 pt-5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Mapped MITRE ATT&amp;CK Techniques
            </h4>
            <p className="mt-2 font-mono text-xs leading-relaxed text-[#00E5FF]">
              {lab.mitreTechniques.join(' · ')}
            </p>
          </div>

          {/* Detection Query / Script Artifact */}
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0A0E14]">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5">
              <span className="font-mono text-xs text-[#E2E8F0] truncate">
                {lab.artifactLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy detection snippet"
                className="inline-flex shrink-0 items-center gap-1.5 rounded border border-slate-700 bg-[#111822] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#00FF66]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#00FF66]/95">
              <code>{lab.artifactCode}</code>
            </pre>
          </div>

          {/* Timeline & Remediation */}
          <div className="grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-5 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Investigation Timeline
              </h4>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {lab.timeline.map((step, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#00E5FF] shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Remediation &amp; Hardening
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {lab.remediation.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#00FF66] shrink-0">
                      [+]
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#0D131B] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={lab.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-700 bg-[#111822] px-4 py-2 font-mono text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#00FF66]/60 hover:text-[#00FF66] whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Repository</span>
            </a>
            <a
              href={lab.writeupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#00E5FF]/50 bg-[#00E5FF]/10 px-4 py-2 font-mono text-xs font-medium text-[#00E5FF] transition-colors hover:border-[#00E5FF] hover:bg-[#00E5FF]/20 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Full Write-up</span>
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-md px-4 py-2 font-mono text-xs text-[#94A3B8] transition-colors hover:bg-slate-800 hover:text-[#E2E8F0] cursor-pointer"
          >
            Close [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
