import { CERTIFICATIONS, LAB_PROJECTS, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export type TerminalLineKind = 'command' | 'output' | 'success' | 'error' | 'accent' | 'link';

export interface TerminalLine {
  id: string;
  kind: TerminalLineKind;
  text: string;
  href?: string;
  download?: string;
  external?: boolean;
}

export interface TerminalExecutionResult {
  lines: TerminalLine[];
  clear?: boolean;
  triggerDownload?: {
    url: string;
    filename: string;
  };
}

export const SUPPORTED_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'labs',
  'certs',
  'contact',
  'linkedin',
  'github',
  'resume',
  'clear',
  'sudo hire',
] as const;

let lineSequence = 0;

function nextId(prefix = 'term'): string {
  lineSequence += 1;
  return `${prefix}-${lineSequence}`;
}

export function resetLineCounterForTest(): void {
  lineSequence = 0;
}

export function executeTerminalCommand(rawInput: string): TerminalExecutionResult {
  const trimmed = rawInput.trim();
  const normalized = trimmed.toLowerCase().replace(/\s+/g, ' ');

  if (!normalized) {
    return { lines: [] };
  }

  const commandEcho: TerminalLine = {
    id: nextId('cmd'),
    kind: 'command',
    text: trimmed,
  };

  if (normalized === 'clear' || normalized === 'cls') {
    return { lines: [], clear: true };
  }

  if (normalized === 'help') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'accent', text: 'Available commands:' },
        { id: nextId(), kind: 'output', text: '  whoami       — Display analyst identity and role focus' },
        { id: nextId(), kind: 'output', text: '  skills       — Print SOC toolkit & core competencies' },
        { id: nextId(), kind: 'output', text: '  labs         — List incident-ticket home labs & projects' },
        { id: nextId(), kind: 'output', text: '  certs        — Show certifications & blue team training' },
        { id: nextId(), kind: 'output', text: '  contact      — Print direct email, GitHub & profile links' },
        { id: nextId(), kind: 'output', text: '  linkedin     — Open clickable LinkedIn profile link' },
        { id: nextId(), kind: 'output', text: '  github       — Open clickable GitHub profile link' },
        { id: nextId(), kind: 'output', text: '  resume       — Download Faisal_Hassan_SOC_Resume.pdf' },
        { id: nextId(), kind: 'output', text: '  sudo hire    — Initiate recruiter fast-track protocol' },
        { id: nextId(), kind: 'output', text: '  clear        — Clear terminal history' },
      ],
    };
  }

  if (normalized === 'whoami') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'success', text: PROFILE.roleLine },
        { id: nextId(), kind: 'output', text: `Status: ${PROFILE.statusLabel}` },
        {
          id: nextId(),
          kind: 'output',
          text: `Focus: ${PROFILE.typingRoles.join(' | ')}`,
        },
      ],
    };
  }

  if (normalized === 'skills') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'accent', text: 'SOC Skills & Toolkit Matrix:' },
        ...SKILL_GROUPS.map((group) => ({
          id: nextId(),
          kind: 'output' as const,
          text: `  [${group.shortLabel}] ${group.items.map((item) => item.name).join(', ')}`,
        })),
      ],
    };
  }

  if (normalized === 'labs') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'accent', text: 'Home Lab & Detection Projects:' },
        ...LAB_PROJECTS.map((lab) => ({
          id: nextId(),
          kind: 'output' as const,
          text: `  ${lab.ticketId} [${lab.severity}] ${lab.title} (${lab.tools.slice(0, 3).join(', ')})`,
        })),
      ],
    };
  }

  if (normalized === 'certs') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'accent', text: 'Certifications & Blue Team Training:' },
        ...CERTIFICATIONS.map((cert) => ({
          id: nextId(),
          kind: 'output' as const,
          text: `  [+] ${cert.name} — ${cert.issuer}`,
        })),
      ],
    };
  }

  if (normalized === 'contact') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'accent', text: 'Direct Connection Endpoints:' },
        {
          id: nextId(),
          kind: 'link',
          text: `  Email    -> mailto:${PROFILE.email}`,
          href: `mailto:${PROFILE.email}`,
        },
        {
          id: nextId(),
          kind: 'link',
          text: `  LinkedIn -> ${PROFILE.linkedinUrl}`,
          href: PROFILE.linkedinUrl,
          external: true,
        },
        {
          id: nextId(),
          kind: 'link',
          text: `  GitHub   -> ${PROFILE.githubUrl}`,
          href: PROFILE.githubUrl,
          external: true,
        },
        {
          id: nextId(),
          kind: 'link',
          text: `  Resume   -> ${PROFILE.resumeFilename}`,
          href: PROFILE.resumePath,
          download: PROFILE.resumeFilename,
        },
      ],
    };
  }

  if (normalized === 'linkedin') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'output', text: 'Opening LinkedIn profile endpoint:' },
        {
          id: nextId(),
          kind: 'link',
          text: PROFILE.linkedinUrl,
          href: PROFILE.linkedinUrl,
          external: true,
        },
      ],
    };
  }

  if (normalized === 'github') {
    return {
      lines: [
        commandEcho,
        { id: nextId(), kind: 'output', text: 'GitHub repositories & detection labs:' },
        {
          id: nextId(),
          kind: 'link',
          text: PROFILE.githubUrl,
          href: PROFILE.githubUrl,
          external: true,
        },
      ],
    };
  }

  if (normalized === 'resume') {
    return {
      lines: [
        commandEcho,
        {
          id: nextId(),
          kind: 'success',
          text: `Initiating download: ${PROFILE.resumeFilename}...`,
        },
        {
          id: nextId(),
          kind: 'link',
          text: `If the download did not start automatically, click here to download ${PROFILE.resumeFilename}`,
          href: PROFILE.resumePath,
          download: PROFILE.resumeFilename,
        },
      ],
      triggerDownload: {
        url: PROFILE.resumePath,
        filename: PROFILE.resumeFilename,
      },
    };
  }

  if (normalized === 'sudo hire') {
    return {
      lines: [
        commandEcho,
        {
          id: nextId(),
          kind: 'success',
          text: '[OK] Authorization granted: Recruiter privilege escalated.',
        },
        {
          id: nextId(),
          kind: 'output',
          text: 'Candidate Faisal Hassan Dar is available for SOC L1/L2 Analyst roles.',
        },
        {
          id: nextId(),
          kind: 'output',
          text: 'Next step: Send an interview invite to flust786@gmail.com or connect on LinkedIn:',
        },
        {
          id: nextId(),
          kind: 'link',
          text: PROFILE.linkedinUrl,
          href: PROFILE.linkedinUrl,
          external: true,
        },
      ],
    };
  }

  return {
    lines: [
      commandEcho,
      {
        id: nextId(),
        kind: 'error',
        text: `bash: ${trimmed}: command not found. Type 'help' to see available commands.`,
      },
    ],
  };
}

export function autocompleteCommand(partial: string): string | null {
  const normalized = partial.trimStart().toLowerCase();
  if (!normalized) {
    return null;
  }
  const match = SUPPORTED_COMMANDS.find((cmd) => cmd.startsWith(normalized));
  return match ?? null;
}

export function filterLabProjects<T extends { category: string }>(
  projects: T[],
  selectedCategory: string
): T[] {
  if (selectedCategory === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === selectedCategory);
}
