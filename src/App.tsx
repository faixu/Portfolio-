import { useState } from 'react';
import { CertsSection } from './components/CertsSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { LabDetailModal } from './components/LabDetailModal';
import { LabsSection } from './components/LabsSection';
import { MiniTerminal } from './components/MiniTerminal';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import type { LabProject } from './data/portfolioData';

export default function App() {
  const [selectedLab, setSelectedLab] = useState<LabProject | null>(null);

  return (
    <div className="relative min-h-screen bg-[#0A0E14] text-[#E2E8F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#00FF66] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#0A0E14]"
      >
        Skip to main content
      </a>

      {/* Very subtle CRT scanline overlay — non-interactive and low opacity */}
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-50"
      />

      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <SkillsSection />
        <LabsSection onSelectLab={setSelectedLab} />
        <CertsSection />
        <MiniTerminal />
      </main>

      <ContactFooter />

      <LabDetailModal lab={selectedLab} onClose={() => setSelectedLab(null)} />
    </div>
  );
}
