import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { CornerDownLeft, TerminalSquare } from 'lucide-react';
import {
  autocompleteCommand,
  executeTerminalCommand,
  type TerminalLine,
} from '../utils/terminalEngine';
import { PROFILE } from '../data/portfolioData';

const QUICK_COMMANDS = ['help', 'skills', 'certs', 'contact', 'linkedin', 'resume', 'sudo hire', 'clear'];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 'boot-1',
    kind: 'accent',
    text: 'Faisal Hassan Dar — Interactive Recruiter Terminal',
  },
  {
    id: 'boot-2',
    kind: 'output',
    text: "Type 'help' to list available commands, or click any quick command below.",
  },
];

function triggerFileDownload(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function MiniTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el && lines.length > INITIAL_LINES.length) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (result.clear) {
      setLines([]);
    } else {
      setLines((prev) => [...prev, ...result.lines]);
    }

    if (result.triggerDownload) {
      triggerFileDownload(result.triggerDownload.url, result.triggerDownload.filename);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const completed = autocompleteCommand(inputValue);
      if (completed) {
        setInputValue(completed);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputValue(history[nextIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      if (historyIndex === -1) return;
      event.preventDefault();
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    }
  };

  return (
    <section id="terminal" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
            ~/terminal
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
            Interactive Mini-Terminal
          </h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#94A3B8]">
            Query my profile directly from the prompt. Supports Tab autocomplete, arrow-key
            history, clickable links, and instant resume download.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0D131B] shadow-2xl">
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#111822] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#E2E8F0]">
              <TerminalSquare className="h-4 w-4 text-[#00FF66]" aria-hidden="true" />
              <span>guest@faisal-soc: ~</span>
            </div>
            <span className="font-mono text-[11px] text-[#94A3B8]">
              Press Tab to autocomplete
            </span>
          </div>

          {/* Output History */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            data-testid="terminal-output"
            aria-live="polite"
            className="max-h-[340px] min-h-[220px] space-y-1.5 overflow-y-auto px-4 py-5 font-mono text-xs leading-relaxed sm:px-6 sm:text-sm cursor-text"
          >
            {lines.length === 0 ? (
              <p className="text-[#94A3B8]">
                Terminal cleared. Type <span className="text-[#00FF66]">help</span> to see
                available commands.
              </p>
            ) : (
              lines.map((line) => {
                if (line.kind === 'command') {
                  return (
                    <p key={line.id} className="pt-1 text-[#E2E8F0]">
                      <span className="text-[#00FF66]">guest@faisal-soc:~$</span>{' '}
                      {line.text}
                    </p>
                  );
                }

                if (line.kind === 'link' && line.href) {
                  return (
                    <p key={line.id}>
                      <a
                        href={line.href}
                        download={line.download}
                        target={line.external ? '_blank' : undefined}
                        rel={line.external ? 'noopener noreferrer' : undefined}
                        className="text-[#00E5FF] underline decoration-[#00E5FF]/50 underline-offset-4 transition-colors hover:text-[#5EF0FF] hover:decoration-[#5EF0FF]"
                      >
                        {line.text}
                      </a>
                    </p>
                  );
                }

                const colorClass =
                  line.kind === 'success'
                    ? 'text-[#00FF66]'
                    : line.kind === 'accent'
                      ? 'text-[#00E5FF] font-semibold'
                      : line.kind === 'error'
                        ? 'text-rose-400'
                        : 'text-[#94A3B8]';

                return (
                  <p key={line.id} className={`whitespace-pre-wrap break-words ${colorClass}`}>
                    {line.text}
                  </p>
                );
              })
            )}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-[#0A0E14] px-4 py-3 sm:px-6"
          >
            <label
              htmlFor="mini-terminal-input"
              className="font-mono text-xs text-[#00FF66] sm:text-sm whitespace-nowrap shrink-0"
            >
              guest@faisal-soc:~$
            </label>
            <input
              ref={inputRef}
              id="mini-terminal-input"
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              placeholder="type 'help' or 'sudo hire'..."
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-[#E2E8F0] placeholder:text-slate-600 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Run terminal command"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-[#00FF66]/40 bg-[#00FF66]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#00FF66] transition-colors hover:bg-[#00FF66]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] cursor-pointer"
            >
              <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Run</span>
            </button>
          </form>

          {/* Quick-Click Command Suggestions */}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/80 bg-[#111822]/70 px-4 py-3 sm:px-6">
            <span className="font-mono text-[11px] text-[#94A3B8]">Quick run:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded border border-slate-700/80 bg-[#0A0E14] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Hidden accessible reference note for resume download path */}
        <p className="mt-3 font-mono text-[11px] text-slate-500">
          Tip: Typing <span className="text-[#00E5FF]">linkedin</span> prints a clickable
          profile link, and <span className="text-[#00FF66]">resume</span> downloads{' '}
          {PROFILE.resumeFilename}.
        </p>
      </div>
    </section>
  );
}
