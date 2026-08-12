import React from 'react';
import { soundEffects } from '../utils/soundEffects';

interface FooterBarProps {
  onOpenTerminal: () => void;
  onOpenSource: () => void;
  onOpenLogs: () => void;
}

export const FooterBar: React.FC<FooterBarProps> = ({
  onOpenTerminal,
  onOpenSource,
  onOpenLogs,
}) => {
  return (
    <footer className="fixed bottom-0 w-full z-40 py-3 px-4 md:px-margin-desktop flex flex-col md:flex-row justify-between items-center bg-[#060e20] border-t-2 border-[#00e639] gap-2 md:gap-0">
      <div className="font-code-sm text-xs md:text-code-sm text-[#e4ffdb]">
        © 2024 DIGITAL_CRAFTSMAN // ALL RIGHTS RESERVED
      </div>

      <nav className="flex gap-6 items-center">
        <button
          onClick={() => {
            soundEffects.terminal();
            onOpenTerminal();
          }}
          className="font-label-md text-label-md text-[#e4ffdb] font-bold hover:text-[#00fd40] transition-opacity relative group"
        >
          TERMINAL
          <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#00fd40] opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </button>

        <button
          onClick={() => {
            soundEffects.click();
            onOpenSource();
          }}
          className="font-label-md text-label-md text-[#3a494b] hover:text-[#e4ffdb] transition-colors relative group"
        >
          SOURCE
          <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#00fd40] opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </button>

        <button
          onClick={() => {
            soundEffects.click();
            onOpenLogs();
          }}
          className="font-label-md text-label-md text-[#3a494b] hover:text-[#e4ffdb] transition-colors relative group"
        >
          LOGS
          <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#00fd40] opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </button>
      </nav>
    </footer>
  );
};
