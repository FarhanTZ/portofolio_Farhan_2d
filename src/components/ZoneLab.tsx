import React, { useState, useEffect } from 'react';
import { ProjectItem, GameMode } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { HERO_CHARACTER_IMAGE } from '../data/portfolioData';
import { Terminal, Gamepad2, FastForward, Monitor, Laptop, Sparkles } from 'lucide-react';

interface ZoneLabProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onOpenRecruiterResume: () => void;
  gameMode: GameMode;
}

export const ZoneLab: React.FC<ZoneLabProps> = ({
  projects,
  onSelectProject,
  onOpenRecruiterResume,
  gameMode,
}) => {
  // Avatar position for Game Mode
  const [avatarPos, setAvatarPos] = useState({ x: 50, y: 50 }); // percentages
  const [systemLogs, setSystemLogs] = useState<string[]>([
    '> Initializing Code Lab... OK',
    '> Loading repositories... OK',
    '> Establishing grid link... OK',
    '> Awaiting user input...'
  ]);

  // Append logs periodically for retro feel
  useEffect(() => {
    const logInterval = setInterval(() => {
      const msgs = [
        '> Syncing GitHub status... OK',
        '> Memory optimization complete.',
        '> Packet telemetry latency: 2ms',
        '> Checking build pipeline status... GREEN',
        '> Ready for interactive command input.'
      ];
      const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
      setSystemLogs((prev) => [...prev.slice(-5), randomMsg]);
    }, 12000);
    return () => clearInterval(logInterval);
  }, []);

  // Keyboard controls in Game Mode
  useEffect(() => {
    if (gameMode !== 'GAME_MODE') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 4;
      const key = e.key.toLowerCase();
      if (['w', 'arrowup'].includes(key)) {
        setAvatarPos((p) => ({ ...p, y: Math.max(15, p.y - step) }));
      } else if (['s', 'arrowdown'].includes(key)) {
        setAvatarPos((p) => ({ ...p, y: Math.min(85, p.y + step) }));
      } else if (['a', 'arrowleft'].includes(key)) {
        setAvatarPos((p) => ({ ...p, x: Math.max(10, p.x - step) }));
      } else if (['d', 'arrowright'].includes(key)) {
        setAvatarPos((p) => ({ ...p, x: Math.min(90, p.x + step) }));
      } else if (key === 'e') {
        soundEffects.interact();
        if (projects[0]) onSelectProject(projects[0]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameMode, projects, onSelectProject]);

  return (
    <div className="w-full min-h-screen pt-20 pb-28 px-4 md:px-margin-desktop max-w-[#1280px] mx-auto flex flex-col items-center">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[200vw] h-[2048px] bg-[linear-gradient(rgba(0,219,231,0.15)_2px,transparent_2px),linear-gradient(90deg,rgba(0,219,231,0.15)_2px,transparent_2px)] bg-[size:64px_64px] iso-container translate-y-32"></div>
      </div>

      {/* Hero Content Section */}
      <div className="z-10 container mx-auto max-w-4xl flex flex-col items-center text-center mt-4 mb-12">
        {/* Central Pixel Character */}
        <div className="relative w-44 h-44 md:w-56 md:h-56 mb-6">
          <div className="absolute inset-0 bg-[#00dbe7]/30 rounded-full blur-xl animate-pulse"></div>
          <img
            src={HERO_CHARACTER_IMAGE}
            alt="Farhan Triputra Ramadhan Profile Photo"
            className="w-full h-full object-cover object-top rounded-full border-4 border-[#00dbe7] shadow-[0_0_25px_rgba(0,219,231,0.8)] relative z-10 hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Title Card */}
        <div className="w-full max-w-3xl border-2 border-[#00dbe7] p-6 mb-8 bg-[#171f33]/90 backdrop-blur-md hard-shadow-primary relative group scanline-overlay">
          <div className="absolute -top-3 left-4 bg-[#0b1326] px-2 font-code-sm text-xs text-[#00dbe7] border border-[#00dbe7]">
            INIT_SEQUENCE.exe
          </div>
          <h1 className="font-display-lg text-3xl md:text- display-lg text-[#e1fdff] mb-3 glitch-hover tracking-tight">
            FARHAN TRIPUTRA RAMADHAN
          </h1>
          <p className="font-headline-md text-lg md:text-2xl text-[#ebb2ff] mb-2">
            Software Engineer / Full-Stack & Mobile Developer
          </p>
          <p className="font-body-lg text-sm md:text-base text-[#b9cacb] italic">
            "Flutter | Laravel | Go | Python | Clean Architecture"
          </p>
        </div>

        {/* Navigation Protocol & Fast Travel Banner */}
        <div className="flex flex-col md:flex-row gap-4 w-full max-w-3xl justify-center items-stretch">
          <div className="border border-[#3a494b] bg-[#131b2e] p-4 flex-1 text-left flex items-start gap-3 hard-shadow-secondary">
            <Gamepad2 className="w-6 h-6 text-[#ebb2ff] shrink-0 mt-1" />
            <div>
              <h3 className="font-label-md text-xs text-[#ebb2ff] mb-1 font-bold uppercase">
                NAVIGATION PROTOCOL
              </h3>
              <p className="font-code-sm text-xs text-[#b9cacb] leading-relaxed">
                Desktop: Use <span className="text-[#e1fdff] border border-[#e1fdff] px-1 font-bold">W</span>
                <span className="text-[#e1fdff] border border-[#e1fdff] px-1 font-bold">A</span>
                <span className="text-[#e1fdff] border border-[#e1fdff] px-1 font-bold">S</span>
                <span className="text-[#e1fdff] border border-[#e1fdff] px-1 font-bold">D</span> or Arrow Keys to move avatar.<br />
                Mobile: Tap map nodes to inspect projects.
              </p>
            </div>
          </div>

          {/* Quick Resume CTA */}
          <div className="flex-1 bg-[#171f33] border-2 border-[#00dbe7] p-4 flex flex-col items-center justify-center gap-2 hard-shadow-primary">
            <p className="font-label-md text-xs text-[#e1fdff]">IN A HURRY?</p>
            <button
              onClick={() => {
                soundEffects.achievement();
                onOpenRecruiterResume();
              }}
              className="chunky-btn px-6 py-2.5 font-headline-md text-sm md:text-base w-full flex items-center justify-center gap-2 font-bold"
            >
              <span>QUICK RESUME</span>
              <FastForward className="w-4 h-4" />
            </button>
            <span className="font-code-sm text-[11px] text-[#849495]">[ RECRUITER VIEW ]</span>
          </div>
        </div>
      </div>

      {/* Zone Header Header Card */}
      <div className="w-full max-w-4xl z-10 mb-8">
        <div className="border-2 border-[#00dbe7] bg-[#131b2e] p-6 hard-shadow-primary relative overflow-hidden">
          <div className="absolute inset-0 scanlines opacity-50"></div>
          <div className="relative z-10">
            <h2 className="font-display-lg text-2xl md:text-3xl text-[#e1fdff] mb-2">ZONE 1: THE CODE LAB</h2>
            <p className="font-body-lg text-sm md:text-base text-[#b9cacb] max-w-2xl mb-4">
              Where ideas transform into scalable applications. Explore live web builds, mobile apps, architecture patterns, and GitHub repositories.
            </p>
            <div className="inline-flex items-center gap-2 border border-[#00dbe7] bg-[#0b1326] px-3 py-1.5 font-code-sm text-xs text-[#00dbe7]">
              <Terminal className="w-4 h-4 text-[#00f2ff]" />
              <span>status: online <span className="blinking-cursor">_</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Isometric Lab Plane */}
      <div className="relative z-10 w-full max-w-4xl min-h-[500px] flex items-center justify-center mb-12">
        <div className="isometric-plane relative w-full aspect-square max-w-2xl border-2 border-[#3a494b] bg-[#060e20]/90 shadow-[0_0_50px_rgba(0,242,255,0.15)] overflow-hidden">
          {/* Plane Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,52,73,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,52,73,0.5)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

          {/* Player Avatar (Game Mode Keyboard Movable) */}
          {gameMode === 'GAME_MODE' && (
            <div
              className="absolute z-30 transition-all duration-150 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ left: `${avatarPos.x}%`, top: `${avatarPos.y}%` }}
            >
              <div className="w-8 h-8 rounded-full border-2 border-[#00fd40] bg-[#00fd40]/30 shadow-[0_0_12px_#00fd40] flex items-center justify-center font-code-sm text-[10px] text-[#00fd40] font-bold">
                P1
              </div>
            </div>
          )}

          {/* Central Terminal / Desk */}
          <button
            onClick={() => {
              soundEffects.interact();
              if (projects[0]) onSelectProject(projects[0]);
            }}
            className="isometric-item absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-44 border-2 border-[#00dbe7] bg-[#171f33] shadow-[0_0_30px_rgba(0,219,231,0.4)] p-4 flex flex-col items-center justify-center group text-center hover:border-[#00f2ff]"
          >
            <div className="absolute inset-0 scanlines opacity-50"></div>
            <Monitor className="w-10 h-10 text-[#00dbe7] mb-2 group-hover:scale-110 transition-transform text-[#00f2ff]" />
            <div className="font-code-sm text-xs text-[#00dbe7] bg-[#0b1326] px-2 py-1 border border-[#00dbe7] group-hover:bg-[#00dbe7] group-hover:text-[#0b1326] transition-colors">
              [E] / TAP TO OPEN<br />PROJECT GALLERY
            </div>
          </button>

          {/* Project Node 1 - E-Commerce API */}
          {projects[0] && (
            <button
              onClick={() => {
                soundEffects.interact();
                onSelectProject(projects[0]);
              }}
              className="isometric-item absolute top-[20%] left-[18%] w-32 h-32 border-2 border-[#ebb2ff] bg-[#222a3d] shadow-[0_0_15px_rgba(235,178,255,0.3)] p-2.5 flex flex-col justify-between text-left group hover:scale-105 transition-transform"
            >
              <div className="flex justify-between items-start">
                <span className="font-code-sm text-xs text-[#ebb2ff]">PRJ_01</span>
                <div className="w-2 h-2 rounded-full bg-[#ebb2ff] animate-pulse"></div>
              </div>
              <div className="text-center font-label-md text-xs text-[#dae2fd] font-bold group-hover:text-[#ebb2ff]">
                E-COMM<br />API
              </div>
            </button>
          )}

          {/* Project Node 2 - Mobile UI */}
          {projects[1] && (
            <button
              onClick={() => {
                soundEffects.interact();
                onSelectProject(projects[1]);
              }}
              className="isometric-item absolute top-[62%] left-[15%] w-32 h-32 border-2 border-[#00fd40] bg-[#222a3d] shadow-[0_0_15px_rgba(0,253,64,0.3)] p-2.5 flex flex-col justify-between text-left group hover:scale-105 transition-transform"
            >
              <div className="flex justify-between items-start">
                <span className="font-code-sm text-xs text-[#00fd40]">PRJ_02</span>
                <div className="w-2 h-2 rounded-full bg-[#00fd40] animate-pulse"></div>
              </div>
              <div className="text-center font-label-md text-xs text-[#dae2fd] font-bold group-hover:text-[#00fd40]">
                MOBILE<br />UI
              </div>
            </button>
          )}

          {/* Project Node 3 - Data Vis */}
          {projects[2] && (
            <button
              onClick={() => {
                soundEffects.interact();
                onSelectProject(projects[2]);
              }}
              className="isometric-item absolute top-[28%] left-[68%] w-32 h-32 border-2 border-[#00dbe7] bg-[#222a3d] shadow-[0_0_15px_rgba(0,219,231,0.3)] p-2.5 flex flex-col justify-between text-left group hover:scale-105 transition-transform"
            >
              <div className="flex justify-between items-start">
                <span className="font-code-sm text-xs text-[#00dbe7]">PRJ_03</span>
                <div className="w-2 h-2 rounded-full bg-[#00dbe7] animate-pulse"></div>
              </div>
              <div className="text-center font-label-md text-xs text-[#dae2fd] font-bold group-hover:text-[#00dbe7]">
                DATA<br />VIS
              </div>
            </button>
          )}

          {/* Project Node 4 - AI Synthesizer */}
          {projects[3] && (
            <button
              onClick={() => {
                soundEffects.interact();
                onSelectProject(projects[3]);
              }}
              className="isometric-item absolute top-[65%] left-[68%] w-32 h-32 border-2 border-[#00f2ff] bg-[#222a3d] shadow-[0_0_15px_rgba(0,242,255,0.3)] p-2.5 flex flex-col justify-between text-left group hover:scale-105 transition-transform"
            >
              <div className="flex justify-between items-start">
                <span className="font-code-sm text-xs text-[#00f2ff]">PRJ_04</span>
                <div className="w-2 h-2 rounded-full bg-[#00f2ff] animate-pulse"></div>
              </div>
              <div className="text-center font-label-md text-xs text-[#dae2fd] font-bold group-hover:text-[#00f2ff]">
                AI TASK<br />SYNTH
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Floating System Log HUD Element (Bottom Right) */}
      <div className="fixed bottom-20 right-4 md:right-margin-desktop w-72 border-2 border-[#3a494b] bg-[#2d3449]/90 backdrop-blur-md p-4 hidden lg:block z-30 shadow-[4px_4px_0px_0px_rgba(11,19,38,1)]">
        <div className="font-code-sm text-xs text-[#849495] border-b border-[#3a494b] pb-2 mb-2 flex justify-between">
          <span>SYSTEM_LOG</span>
          <span>v1.0.4</span>
        </div>
        <div className="space-y-1 font-code-sm text-xs max-h-32 overflow-y-auto">
          {systemLogs.map((log, i) => (
            <div key={i} className="text-[#b9cacb] truncate">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
