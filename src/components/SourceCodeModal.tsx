import React from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Code2, CheckCircle2, ShieldCheck, Terminal } from 'lucide-react';

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

interface SourceCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1326] border-2 border-[#00dbe7] hard-shadow-primary max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden scanline-overlay">
        {/* Title Bar */}
        <div className="bg-[#171f33] px-6 py-3 border-b-2 border-[#00dbe7] flex justify-between items-center">
          <div className="flex items-center gap-2 font-display-lg text-lg text-[#00dbe7]">
            <Code2 className="w-5 h-5 text-[#00f2ff]" />
            <span>SOURCE_ARCHIVE // PORTOFOLIO_V1.0</span>
          </div>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="text-[#b9cacb] hover:text-[#ffb4ab] transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#dae2fd] bg-[#060e20]">
          <div className="p-4 bg-[#131b2e] border border-[#3a494b] flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="font-headline-md text-lg text-[#e1fdff]">FarhanTZ/portofolio_Farhan_2d</h3>
              <p className="font-code-sm text-xs text-[#b9cacb]">Open Source Cyberpunk 2D Portfolio Framework</p>
            </div>
            <a
              href="https://github.com/FarhanTZ"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-[#00f2ff] text-[#00363a] font-bold font-code-sm text-xs flex items-center gap-1.5 hover:bg-[#e1fdff] transition-colors self-start sm:self-auto"
            >
              <GithubIcon className="w-4 h-4" /> VIEW ON GITHUB
            </a>
          </div>

          <div>
            <h4 className="font-headline-md text-sm text-[#00e639] uppercase mb-2">Build Specifications</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-code-sm text-xs">
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#849495] block mb-1">FRAMEWORK</span>
                <span className="text-[#00f2ff] font-bold">React 19 + Vite 6</span>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#849495] block mb-1">STYLING</span>
                <span className="text-[#ebb2ff] font-bold">Tailwind CSS v4</span>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#849495] block mb-1">ANIMATION</span>
                <span className="text-[#00e639] font-bold">Motion + Web Audio</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-headline-md text-sm text-[#ebb2ff] uppercase mb-2">Project Structure</h4>
            <pre className="p-4 bg-[#0b1326] border border-[#3a494b] font-code-sm text-xs text-[#00fd40] overflow-x-auto leading-relaxed">
{`src/
├── components/
│   ├── TopAppBar.tsx      # HUD Header Navigation
│   ├── SideNavBar.tsx     # Player Stats HUD
│   ├── ZoneLab.tsx        # Zone 1: Code Lab
│   ├── ZoneWorkshop.tsx   # Zone 2: Skill Workshop
│   ├── ZoneHistory.tsx    # Zone 3: Hall of History
│   ├── ZoneLounge.tsx     # Zone 4: The Lounge
│   ├── TerminalDrawer.tsx # Interactive CLI Terminal
│   └── ProjectModal.tsx   # Project Inspector
├── data/
│   └── portfolioData.ts   # Projects & Milestones Data
└── utils/
    └── soundEffects.ts    # Web Audio Synthesizer`}
            </pre>
          </div>

          <div className="flex items-center gap-2 p-3 bg-[#131b2e] border border-[#00e639] text-xs font-code-sm text-[#00e639]">
            <ShieldCheck className="w-4 h-4 text-[#00e639]" />
            <span>Apache 2.0 Open Source License // Free to clone and customize</span>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#171f33] px-6 py-3 border-t border-[#3a494b] flex justify-end">
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00dbe7] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
