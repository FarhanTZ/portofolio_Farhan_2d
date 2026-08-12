import React, { useState, useEffect } from 'react';
import { ZoneId, GameMode, PlayerStats, ProjectItem, LoungeMessage } from './types';
import {
  INITIAL_PLAYER_STATS,
  PROJECTS_DATA,
  INITIAL_LOUNGE_MESSAGES,
} from './data/portfolioData';
import { soundEffects } from './utils/soundEffects';

import { TopAppBar } from './components/TopAppBar';
import { SideNavBar } from './components/SideNavBar';
import { FooterBar } from './components/FooterBar';
import { ZoneLab } from './components/ZoneLab';
import { ZoneWorkshop } from './components/ZoneWorkshop';
import { ZoneHistory } from './components/ZoneHistory';
import { ZoneLounge } from './components/ZoneLounge';

import { ProjectModal } from './components/ProjectModal';
import { RecruiterResumeModal } from './components/RecruiterResumeModal';
import { TerminalDrawer } from './components/TerminalDrawer';
import { MapModal } from './components/MapModal';
import { SourceCodeModal } from './components/SourceCodeModal';
import { LogsDrawer } from './components/LogsDrawer';

import { Code, Construction, History, MessageSquare } from 'lucide-react';

export default function App() {
  const [activeZone, setActiveZone] = useState<ZoneId>('LAB');
  const [gameMode, setGameMode] = useState<GameMode>('GAME_MODE');
  const [playerStats, setPlayerStats] = useState<PlayerStats>(INITIAL_PLAYER_STATS);

  // Modals & Drawers State
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isRecruiterResumeOpen, setIsRecruiterResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isSourceOpen, setIsSourceOpen] = useState(false);
  const [isLogsOpen, setIsLogsOpen] = useState(false);

  // Lounge Messages
  const [messages, setMessages] = useState<LoungeMessage[]>(INITIAL_LOUNGE_MESSAGES);

  // Drink Coffee Handler
  const handleDrinkCoffee = () => {
    setPlayerStats((prev) => ({
      ...prev,
      coffee: prev.coffee + 1,
      loc: prev.loc + 100, // Drinking coffee adds code lines!
    }));
  };

  // Add Lounge Message
  const handleSendMessage = (newMsg: Omit<LoungeMessage, 'id' | 'timestamp'>) => {
    const formatted: LoungeMessage = {
      ...newMsg,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };
    setMessages((prev) => [formatted, ...prev]);
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      // Don't trigger when typing in input/textarea
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (['input', 'textarea'].includes(activeTag)) return;

      const key = e.key.toLowerCase();
      if (key === 'm') {
        soundEffects.teleport();
        setIsMapOpen((prev) => !prev);
      } else if (key === 't') {
        soundEffects.terminal();
        setIsTerminalOpen((prev) => !prev);
      } else if (key === '1') {
        setActiveZone('LAB');
      } else if (key === '2') {
        setActiveZone('WORKSHOP');
      } else if (key === '3') {
        setActiveZone('HISTORY');
      } else if (key === '4') {
        setActiveZone('LOUNGE');
      }
    };

    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, []);

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] min-h-screen relative font-body-md overflow-x-hidden selection:bg-[#00f2ff] selection:text-[#00363a]">
      {/* Top Header */}
      <TopAppBar
        activeZone={activeZone}
        onSelectZone={(z) => setActiveZone(z)}
        gameMode={gameMode}
        onToggleGameMode={() =>
          setGameMode((prev) => (prev === 'GAME_MODE' ? 'STANDARD' : 'GAME_MODE'))
        }
        onOpenMap={() => setIsMapOpen(true)}
      />

      {/* Side HUD Bar */}
      <SideNavBar
        playerStats={playerStats}
        onDrinkCoffee={handleDrinkCoffee}
        onInteract={() => setIsTerminalOpen(true)}
        activeZone={activeZone}
        onSelectZone={(z) => setActiveZone(z)}
      />

      {/* Main View Router */}
      <main className="w-full min-h-screen relative">
        {activeZone === 'LAB' && (
          <ZoneLab
            projects={PROJECTS_DATA}
            onSelectProject={(p) => setSelectedProject(p)}
            onOpenRecruiterResume={() => setIsRecruiterResumeOpen(true)}
            gameMode={gameMode}
          />
        )}

        {activeZone === 'WORKSHOP' && <ZoneWorkshop />}

        {activeZone === 'HISTORY' && <ZoneHistory />}

        {activeZone === 'LOUNGE' && (
          <ZoneLounge
            messages={messages}
            onSendMessage={handleSendMessage}
            onOpenRecruiterResume={() => setIsRecruiterResumeOpen(true)}
          />
        )}
      </main>

      {/* Mobile Bottom Zone Switcher (Shown on screens where sidebar is hidden) */}
      <div className="md:hidden fixed bottom-12 left-0 right-0 z-40 bg-[#171f33]/95 backdrop-blur-md border-t border-[#00dbe7] px-4 py-2 flex justify-around items-center">
        <button
          onClick={() => {
            soundEffects.click();
            setActiveZone('LAB');
          }}
          className={`flex flex-col items-center gap-1 font-label-md text-[10px] ${
            activeZone === 'LAB' ? 'text-[#00f2ff] font-bold' : 'text-[#b9cacb]'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>LAB</span>
        </button>

        <button
          onClick={() => {
            soundEffects.click();
            setActiveZone('WORKSHOP');
          }}
          className={`flex flex-col items-center gap-1 font-label-md text-[10px] ${
            activeZone === 'WORKSHOP' ? 'text-[#ebb2ff] font-bold' : 'text-[#b9cacb]'
          }`}
        >
          <Construction className="w-4 h-4" />
          <span>WORKSHOP</span>
        </button>

        <button
          onClick={() => {
            soundEffects.click();
            setActiveZone('HISTORY');
          }}
          className={`flex flex-col items-center gap-1 font-label-md text-[10px] ${
            activeZone === 'HISTORY' ? 'text-[#00fd40] font-bold' : 'text-[#b9cacb]'
          }`}
        >
          <History className="w-4 h-4" />
          <span>HISTORY</span>
        </button>

        <button
          onClick={() => {
            soundEffects.click();
            setActiveZone('LOUNGE');
          }}
          className={`flex flex-col items-center gap-1 font-label-md text-[10px] ${
            activeZone === 'LOUNGE' ? 'text-[#00f2ff] font-bold' : 'text-[#b9cacb]'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>LOUNGE</span>
        </button>
      </div>

      {/* Footer Navigation Bar */}
      <FooterBar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenSource={() => setIsSourceOpen(true)}
        onOpenLogs={() => setIsLogsOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <RecruiterResumeModal
        isOpen={isRecruiterResumeOpen}
        onClose={() => setIsRecruiterResumeOpen(false)}
      />

      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onSelectZone={(z) => setActiveZone(z)}
        onDrinkCoffee={handleDrinkCoffee}
      />

      <MapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        activeZone={activeZone}
        onSelectZone={(z) => setActiveZone(z)}
      />

      <SourceCodeModal
        isOpen={isSourceOpen}
        onClose={() => setIsSourceOpen(false)}
      />

      <LogsDrawer
        isOpen={isLogsOpen}
        onClose={() => setIsLogsOpen(false)}
      />
    </div>
  );
}
