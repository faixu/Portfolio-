import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: '~/home', href: '#home' },
  { id: 'skills', label: '~/skills', href: '#skills' },
  { id: 'labs', label: '~/labs', href: '#labs' },
  { id: 'certs', label: '~/certs', href: '#certs' },
  { id: 'contact', label: '~/contact', href: '#contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800/80 bg-[#0A0E14]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Terminal brand prompt */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-mono text-sm font-semibold tracking-tight text-[#E2E8F0] transition-colors hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0"
        >
          <span className="text-[#00FF66]">{PROFILE.handle}</span>
          <span className="text-[#94A3B8]">:~$</span>
        </a>

        {/* Zone 2: Terminal tab navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 font-mono text-xs lg:text-sm transition-colors whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] ${
                  isActive
                    ? 'text-[#00FF66] bg-[#111822]'
                    : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#111822]/60'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#00FF66]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Availability status badge + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-2 rounded-md border border-[#00FF66]/35 bg-[#00FF66]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#00FF66] whitespace-nowrap shrink-0">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#00FF66] animate-status-blink"
            />
            <span>{PROFILE.statusLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-slate-700 bg-[#111822] p-2 text-[#E2E8F0] transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible terminal tab drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#0A0E14]/98 px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 font-mono text-sm transition-colors ${
                    isActive
                      ? 'bg-[#111822] text-[#00FF66]'
                      : 'text-[#94A3B8] hover:bg-[#111822]/70 hover:text-[#E2E8F0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center gap-2 rounded-md border border-[#00FF66]/35 bg-[#00FF66]/10 px-3 py-2 font-mono text-[11px] font-medium text-[#00FF66]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#00FF66] animate-status-blink"
            />
            <span>{PROFILE.statusLabel}</span>
          </div>
        </div>
      )}
    </header>
  );
}
