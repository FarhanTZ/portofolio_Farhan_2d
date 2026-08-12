import React from 'react';
import { PlayerStats, ZoneId } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Code, Coffee, TrendingUp, Sparkles } from 'lucide-react';

interface SideNavBarProps {
  playerStats: PlayerStats;
  onDrinkCoffee: () => void;
  onInteract: () => void;
  activeZone: ZoneId;
  onSelectZone: (zone: ZoneId) => void;
}

export const SideNavBar: React.FC<SideNavBarProps> = ({
  playerStats,
  onDrinkCoffee,
  onInteract,
  activeZone,
  onSelectZone,
}) => {
  return (
    <aside className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col p-4 space-y-6 bg-[#171f33] h-[calc(100vh-120px)] w-64 rounded-r-lg border-r-2 border-[#ebb2ff] shadow-[4px_4px_0px_0px_rgba(235,178,255,1)] z-40">
      {/* Player Identity */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#ebb2ff]/30">
        <div className="w-12 h-12 bg-[#0b1326] border-2 border-[#ebb2ff] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(235,178,255,0.5)] overflow-hidden shrink-0 rounded-full">
          <img
            src={playerStats.avatarUrl}
            alt="Farhan Triputra Ramadhan Profile Avatar"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <h2 className="font-headline-md text-headline-md text-[#ebb2ff] truncate">
            {playerStats.name}
          </h2>
          <p className="font-code-sm text-code-sm text-[#b9cacb] truncate">
            {playerStats.role}
          </p>
        </div>
      </div>

      {/* Stats Navigation Links */}
      <div className="flex-1 flex flex-col gap-3 pt-2">
        <button
          onClick={() => {
            soundEffects.click();
            onSelectZone('LAB');
          }}
          className={`flex items-center gap-3 p-2.5 text-left w-full transition-all group ${
            activeZone === 'LAB'
              ? 'text-[#ebb2ff] font-bold bg-[#ebb2ff]/10 border-l-2 border-[#ebb2ff] translate-x-1'
              : 'text-[#b9cacb] opacity-80 hover:bg-[#ebb2ff]/10 hover:text-[#ebb2ff] hover:translate-x-1'
          }`}
        >
          <Code className="w-5 h-5 text-[#ebb2ff]" />
          <span className="font-code-sm text-code-sm">
            LOC: {(playerStats.loc / 1000).toFixed(0)}K
          </span>
        </button>

        {/* Coffee Interactive Counter */}
        <button
          onClick={() => {
            soundEffects.coffee();
            onDrinkCoffee();
          }}
          title="Click to drink coffee and gain dev energy!"
          className="flex items-center justify-between p-2.5 text-left w-full text-[#b9cacb] opacity-90 hover:bg-[#ebb2ff]/10 hover:text-[#ebb2ff] transition-all group border border-transparent hover:border-[#ebb2ff]/30 hover:translate-x-1"
        >
          <div className="flex items-center gap-3">
            <Coffee className="w-5 h-5 text-[#ebb2ff]" />
            <span className="font-code-sm text-code-sm">
              COFFEE: {playerStats.coffee}
            </span>
          </div>
          <span className="text-[10px] bg-[#ebb2ff]/20 text-[#ebb2ff] px-1.5 py-0.5 rounded font-code-sm opacity-0 group-hover:opacity-100 transition-opacity">
            +1 ☕
          </span>
        </button>

        <button
          onClick={() => {
            soundEffects.achievement();
            onSelectZone('WORKSHOP');
          }}
          className={`flex items-center gap-3 p-2.5 text-left w-full transition-all group ${
            activeZone === 'WORKSHOP'
              ? 'text-[#ebb2ff] font-bold bg-[#ebb2ff]/10 border-l-2 border-[#ebb2ff] translate-x-1'
              : 'text-[#b9cacb] opacity-80 hover:bg-[#ebb2ff]/10 hover:text-[#ebb2ff] hover:translate-x-1'
          }`}
        >
          <TrendingUp className="w-5 h-5 text-[#ebb2ff]" />
          <span className="font-code-sm text-code-sm">
            EXP: LVL {playerStats.exp}
          </span>
        </button>
      </div>

      {/* Quick Action Hint */}
      <div className="bg-[#131b2e] p-3 border border-[#3a494b]">
        <div className="flex items-center gap-2 text-xs text-[#00e639] font-code-sm mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          SYSTEM_READY
        </div>
        <p className="text-[11px] text-[#b9cacb] font-body-md leading-tight">
          WASD or Click to navigate zones. Tap interactive terminals to inspect build archives.
        </p>
      </div>

      {/* Bottom Action */}
      <div className="mt-auto pt-3 border-t border-[#ebb2ff]/30">
        <button
          onClick={() => {
            soundEffects.interact();
            onInteract();
          }}
          className="w-full text-center border-2 border-[#ebb2ff] bg-[#0b1326] text-[#ebb2ff] py-2 font-code-sm text-code-sm hover:bg-[#ebb2ff] hover:text-[#0b1326] transition-colors shadow-[2px_2px_0px_0px_rgba(235,178,255,0.8)] active:translate-x-0.5 active:translate-y-0.5"
        >
          INTERACT [E]
        </button>
      </div>
    </aside>
  );
};
