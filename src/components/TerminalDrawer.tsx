import React, { useState, useRef, useEffect } from 'react';
import { ZoneId } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { X, Terminal as TerminalIcon, Send, CornerDownLeft } from 'lucide-react';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectZone: (zone: ZoneId) => void;
  onDrinkCoffee: () => void;
}

interface CommandOutput {
  id: string;
  command: string;
  text: string;
  type?: 'INFO' | 'SUCCESS' | 'ERROR' | 'SYS';
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({
  isOpen,
  onClose,
  onSelectZone,
  onDrinkCoffee,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'system.init',
      text: 'PORTOFOLIO_CLI v1.0.4 initialized. Type "help" to view all available commands.',
      type: 'SYS'
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    soundEffects.terminal();
    const clean = raw.toLowerCase();
    const args = clean.split(' ');
    const primary = args[0];

    let outputText = '';
    let outputType: 'INFO' | 'SUCCESS' | 'ERROR' | 'SYS' = 'INFO';

    if (primary === 'help') {
      outputText = `AVAILABLE COMMANDS:
  help                    - Display this manual
  whoami                  - Print developer persona profile
  projects / ls projects  - List all interactive project builds
  skills / ls skills      - List core engineering toolsets
  zone <lab|workshop|history|lounge> - Fast travel to zone
  coffee                  - Increment coffee counter (+1)
  contact                 - View email & social links
  matrix                  - Toggle digital matrix visual feedback
  clear                   - Clear command buffer history`;
    } else if (primary === 'whoami') {
      outputText = `FARHAN TRIPUTRA RAMADHAN, S.Kom
Role: Software Engineer / Full-Stack & Mobile Developer
Degree: Sarjana Komputer (S.Kom) - BINUS University (IPK: 3.45 / 4.00)
Location: Malang, Jawa Timur | Phone: +62 822-3387-8422
Email: farhantriputra31@gmail.com
Focus: Flutter, Laravel, Go, Python, YOLOv8s AI, Clean Architecture`;
    } else if (primary === 'projects' || (primary === 'ls' && args[1] === 'projects')) {
      outputText = `[PROJECT GALLERY]
  PRJ_01: Event Booking System - Malang Creative Center (Laravel, Go, MySQL, Virtual 360°)
  PRJ_02: Visitor Counter & CPG Dashboard - MCC (Python, YOLOv8s AI, Real-time Analytics)
  PRJ_03: Glupulse Health App - Skripsi BINUS (Flutter, Clean Architecture, Cubit, AI Recs)
  PRJ_04: Cyberpunk 2D Neon Craftsman Portfolio (React 19, Tailwind v4, Web Audio)`;
    } else if (primary === 'skills' || (primary === 'ls' && args[1] === 'skills')) {
      outputText = `[SKILL WORKSHOP]
  - Flutter / Dart (Clean Architecture & Cubit) [90%]
  - Laravel / PHP & RESTful API [88%]
  - Go / Golang Microservices [82%]
  - Python & YOLOv8s AI Data Analytics [85%]
  - MySQL & PostgreSQL Database Engines [85%]
  - Git, Postman, Figma Design System [88%]`;
    } else if (primary === 'zone') {
      const target = args[1]?.toUpperCase() as ZoneId;
      if (['LAB', 'WORKSHOP', 'HISTORY', 'LOUNGE'].includes(target)) {
        onSelectZone(target);
        outputText = `Teleporting to ZONE: ${target}... Success!`;
        outputType = 'SUCCESS';
      } else {
        outputText = `Unknown zone "${args[1]}". Valid zones: lab, workshop, history, lounge`;
        outputType = 'ERROR';
      }
    } else if (primary === 'coffee') {
      onDrinkCoffee();
      outputText = `Coffee consumed! ☕ Dev energy restored. (+1 Coffee Count)`;
      outputType = 'SUCCESS';
    } else if (primary === 'contact' || primary === 'lounge') {
      onSelectZone('LOUNGE');
      outputText = `Navigating to Lounge. Contact: farhantriputra31@gmail.com`;
      outputType = 'SUCCESS';
    } else if (primary === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else if (primary === 'sudo') {
      outputText = `Permission denied: User 'PLAYER_01' is already superuser!`;
      outputType = 'ERROR';
    } else if (primary === 'matrix') {
      outputText = `Matrix mode activated! Wake up, Neo... 🟢`;
      outputType = 'SUCCESS';
    } else {
      outputText = `Command not recognized: "${raw}". Type "help" for a list of available commands.`;
      outputType = 'ERROR';
    }

    setHistory((prev) => [
      ...prev,
      { id: String(Date.now()), command: raw, text: outputText, type: outputType }
    ]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 md:p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0b1326] border-t-2 md:border-2 border-[#00e639] hard-shadow-primary w-full max-w-4xl h-[70vh] flex flex-col overflow-hidden scanline-overlay">
        {/* Title Bar */}
        <div className="bg-[#171f33] px-4 py-2.5 border-b border-[#00e639] flex justify-between items-center">
          <div className="flex items-center gap-2 font-code-sm text-xs text-[#00e639]">
            <TerminalIcon className="w-4 h-4 text-[#00e639]" />
            <span>TERMINAL_CLI // PLAYER_01@PORTOFOLIO:~</span>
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

        {/* Console Log Area */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 font-code-sm text-xs md:text-sm bg-[#060e20] text-[#e4ffdb]">
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-center gap-2 text-[#00f2ff]">
                <span className="text-[#00e639]">&gt;</span>
                <span className="font-bold">{item.command}</span>
              </div>
              <pre
                className={`whitespace-pre-wrap pl-4 font-code-sm ${
                  item.type === 'ERROR'
                    ? 'text-[#ffb4ab]'
                    : item.type === 'SUCCESS'
                    ? 'text-[#00fd40]'
                    : 'text-[#b9cacb]'
                }`}
              >
                {item.text}
              </pre>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(inputVal);
          }}
          className="bg-[#131b2e] p-3 border-t border-[#3a494b] flex items-center gap-2"
        >
          <span className="font-code-sm text-xs text-[#00e639] pl-1">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type command here (e.g. 'help', 'projects', 'zone lounge')..."
            className="flex-1 bg-transparent border-none outline-none font-code-sm text-xs md:text-sm text-[#e1fdff] placeholder-[#3a494b]"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-[#00e639] text-[#003907] font-bold text-xs font-code-sm flex items-center gap-1 hover:bg-[#72ff70] transition-colors"
          >
            <span>RUN</span>
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
